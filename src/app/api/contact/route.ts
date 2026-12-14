import {NextRequest,NextResponse} from 'next/server';
const escapeHtml=(value:string)=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char] as string));
export async function POST(req:NextRequest){
 try{
  const body=await req.json();
  const name=typeof body.name==='string'?body.name.trim():'';
  const email=typeof body.email==='string'?body.email.trim():'';
  const message=typeof body.message==='string'?body.message.trim():'';
  if(!name||!email||!message||name.length>100||email.length>254||message.length>5000||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:'Please provide valid contact details.'},{status:400});
  if(!process.env.RESEND_API_KEY)return NextResponse.json({error:'Contact email is not configured yet.'},{status:503});
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:'Portfolio Contact <onboarding@resend.dev>',to:['abhishek.vmt9731@gmail.com'],reply_to:email,subject:`Portfolio enquiry from ${name}`,html:`<h2>New portfolio enquiry</h2><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Message:</b></p><p>${escapeHtml(message).replace(/\n/g,'<br/>')}</p>`})});
  if(!response.ok){console.error('Resend error:',await response.text());return NextResponse.json({error:'Unable to send email.'},{status:502})}
  return NextResponse.json({success:true});
 }catch(error){console.error('Contact API error:',error);return NextResponse.json({error:'Invalid request.'},{status:400})}
}
