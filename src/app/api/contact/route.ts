import { NextResponse } from "next/server";
import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = formSchema.parse(body);

    // Placeholder: Send email using Nodemailer or Resend
    // e.g. await resend.emails.send({...})
    // To: [placeholder: admin email address]
    
    console.log("Mock email sent to admin: ", data);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}
