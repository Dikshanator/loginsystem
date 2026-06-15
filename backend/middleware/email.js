import  transporter from "./email.config.js";
export const SendverificationCode=async (Email, verificationCode) => {
  try {
    const response  = await transporter.sendMail({
        from: '"Niggers Society" <diksantdahal100@gmail.com>', // sender address
        to: Email, // list of recipients
        subject: "Verify your email ", // subject line
        text: "Verify your email", // plain text body
        html: `<b>${verificationCode}</b>`, // HTML body
      });
      console.log("Email sent successfully:",response);
    } catch (error){
        console.log("Email error")
    }   
     
}