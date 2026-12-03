import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, updateProfile, onAuthStateChanged, type User } from "firebase/auth";
import { auth, db } from "./firebase";
import { doc, setDoc } from "firebase/firestore";
function requireAuth(){if(!auth) throw new Error("Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE values from .env.example.");return auth}
export async function register(email:string,password:string,name:string){const user=await createUserWithEmailAndPassword(requireAuth(),email,password);await updateProfile(user.user,{displayName:name});if(db)await setDoc(doc(db,"users",user.user.uid),{displayName:name,email:user.user.email,createdAt:new Date()});return user.user}
export async function login(email:string,password:string){return (await signInWithEmailAndPassword(requireAuth(),email,password)).user}
export async function resetPassword(email:string){return sendPasswordResetEmail(requireAuth(),email)}
export async function logout(){return signOut(requireAuth())}
export function watchUser(callback:(user:User|null)=>void){return onAuthStateChanged(requireAuth(),callback)}
