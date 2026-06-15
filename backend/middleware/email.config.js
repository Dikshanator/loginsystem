import nodemailer from "nodemailer";

// Create a transporter using SMTP
 const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {   
    user: "dikshantdahal100@gmail.com",
    pass: "jgtu clup wypl xvpt",
  },
})
const sendEmail=async () => {
    try {
  const info = await transporter.sendMail({
    from: '"Niggers Society" <diksantdahal100@gmail.com>', // sender address
    to: "dikshant.222017@ncit.edu.np", // list of recipients
    subject: "Hello ", // subject line
    text: "Hello from nigger society", // plain text body
    html: "<b>Hello world?</b>", // HTML body
  });
 
  console.log(info)
} catch (error) {
    console.error("Error sending email:", error);
}

};
 export default transporter;
 