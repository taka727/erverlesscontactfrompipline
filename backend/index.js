import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
const ses = new SESClient({ region: "ap-northeast-1" });

export const handler = async (event) => {
  const body = JSON.parse(event.body || "{}");
  
  const params = {
    Source: "SES@example.com", 
    Destination: { ToAddresses: [body.email] },
    Message: {
      Subject: { Data: "Inquiry Received" },
      Body: { Text: { Data: `Message: ${body.message}` } },
    },
  };

  try {
    const command = new SendEmailCommand(params);
    await ses.send(command);
    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*" }, 
      body: JSON.stringify({ message: "Success!" }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};