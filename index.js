const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore}=require('firebase-admin/firestore');
initializeApp();
exports.adminResetPassword=onCall({region:'us-central1'},async request=>{
 const actor=request.auth?.uid;
 if(!actor)throw new HttpsError('unauthenticated','Sign in first');
 const db=getFirestore(),admins=db.collection('admins');
 if(!(await admins.doc(actor).get()).exists)throw new HttpsError('permission-denied','Administrator required');
 const {uid,password}=request.data||{};
 if(typeof uid!=='string'||!/^[A-Za-z0-9_-]{1,128}$/.test(uid)||typeof password!=='string'||password.length<12||password.length>128)throw new HttpsError('invalid-argument','Invalid account or password');
 if(actor===uid||(await admins.doc(uid).get()).exists)throw new HttpsError('permission-denied','Admin accounts are protected');
 if(!(await db.collection('users').doc(uid).get()).exists)throw new HttpsError('not-found','Account not found');
 const auth=getAuth();
 try{await auth.updateUser(uid,{password});}catch(e){if(e.code==='auth/user-not-found')throw new HttpsError('not-found','Account not found');throw new HttpsError('internal','Password update failed');}
 try{await auth.revokeRefreshTokens(uid);}catch{throw new HttpsError('internal','رمز تغییر کرد، اما لغو نشست‌های قبلی کامل نشد.');}
 return {ok:true};
});
