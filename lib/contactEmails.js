const BLUE = "#0047FF";
export const LOGO_CID = "brodevs-studios-logo";

const escapeHtml = (value) => String(value)
   .replaceAll("&", "&amp;")
   .replaceAll("<", "&lt;")
   .replaceAll(">", "&gt;")
   .replaceAll('"', "&quot;")
   .replaceAll("'", "&#39;");

const messageHtml = (value) => escapeHtml(value).replaceAll("\n", "<br>");

const emailShell = ({ preheader, label, title, intro, content, footer }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F3F5FA;color:#172033;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;">
  <div style="display:none;font-size:1px;line-height:1px;color:#F3F5FA;max-height:0;max-width:0;opacity:0;overflow:hidden;">${escapeHtml(preheader)}</div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background-color:#F3F5FA;">
    <tr><td align="center" style="padding:28px 14px 40px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="border-collapse:collapse;width:100%;max-width:600px;background-color:#FFFFFF;">
        <tr><td style="height:5px;background-color:${BLUE};font-size:1px;line-height:5px;">&nbsp;</td></tr>
        <tr><td style="padding:26px 28px 22px;background-color:#0B1020;">
          <img src="cid:${LOGO_CID}" width="240" height="80" alt="BRODEVS STUDIOS" style="display:block;width:240px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;">
        </td></tr>
        <tr><td style="padding:34px 28px 12px;">
          <p style="margin:0 0 12px;color:${BLUE};font-size:11px;font-weight:700;line-height:16px;letter-spacing:2px;text-transform:uppercase;">${escapeHtml(label)}</p>
          <h1 style="margin:0 0 16px;color:#111827;font-size:28px;font-weight:700;line-height:34px;">${escapeHtml(title)}</h1>
          <p style="margin:0;color:#526072;font-size:15px;line-height:24px;">${intro}</p>
        </td></tr>
        <tr><td style="padding:16px 28px 32px;">${content}</td></tr>
        <tr><td style="padding:20px 28px 26px;border-top:1px solid #E7EAF0;background-color:#FAFBFE;">
          <p style="margin:0 0 5px;color:#172033;font-size:12px;font-weight:700;line-height:18px;letter-spacing:1px;">BRODEVS STUDIOS</p>
          <p style="margin:0;color:#7A8494;font-size:12px;line-height:19px;">${escapeHtml(footer)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

const detailRow = (label, value) => `
  <tr>
    <td width="112" valign="top" style="width:112px;padding:12px 12px 12px 0;border-bottom:1px solid #E7EAF0;color:#697586;font-size:12px;font-weight:700;line-height:20px;text-transform:uppercase;letter-spacing:1px;">${escapeHtml(label)}</td>
    <td valign="top" style="padding:12px 0;border-bottom:1px solid #E7EAF0;color:#172033;font-size:14px;line-height:20px;word-break:break-word;">${escapeHtml(value)}</td>
  </tr>`;

export function internalInquiryEmail({ name, email, phone, message }, submittedAt = new Date()) {
   const dateLabel = `${new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(submittedAt)} UTC`;
   const content = `
     <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
       ${detailRow("Name", name)}
       ${detailRow("Email", email)}
       ${detailRow("Phone", phone)}
       ${detailRow("Received", dateLabel)}
     </table>
     <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;margin-top:24px;background-color:#F7F9FF;border-left:4px solid ${BLUE};">
       <tr><td style="padding:20px 22px;">
         <p style="margin:0 0 10px;color:${BLUE};font-size:11px;font-weight:700;line-height:16px;letter-spacing:1.5px;text-transform:uppercase;">Project inquiry</p>
         <p style="margin:0;color:#172033;font-size:14px;line-height:23px;word-break:break-word;">${messageHtml(message)}</p>
       </td></tr>
     </table>`;

   return {
      subject: `New project inquiry from ${name}`,
      text: `New BRODEVS STUDIOS project inquiry\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nReceived: ${dateLabel}\n\nProject inquiry:\n${message}\n\nReply to this email to contact the client.`,
      html: emailShell({
         preheader: `New project inquiry from ${name}`,
         label: "New inquiry",
         title: "A new project starts here.",
         intro: "Someone reached out through the BRODEVS STUDIOS contact form. Reply to this email to continue the conversation.",
         content,
         footer: "Internal contact notification · Sent from the website contact form.",
      }),
   };
}

export function confirmationEmail({ name, message }) {
   const safeName = escapeHtml(name);
   const content = `
     <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background-color:#F7F9FF;border-left:4px solid ${BLUE};">
       <tr><td style="padding:20px 22px;">
         <p style="margin:0 0 10px;color:${BLUE};font-size:11px;font-weight:700;line-height:16px;letter-spacing:1.5px;text-transform:uppercase;">Your message</p>
         <p style="margin:0;color:#172033;font-size:14px;line-height:23px;word-break:break-word;">${messageHtml(message)}</p>
       </td></tr>
     </table>
     <p style="margin:22px 0 0;color:#526072;font-size:14px;line-height:23px;">We’ll review your project details and get back to you by email. In the meantime, feel free to reply if there’s anything else we should know.</p>`;

   return {
      subject: "We received your inquiry | BRODEVS STUDIOS",
      text: `Hi ${name},\n\nThanks for reaching out to BRODEVS STUDIOS. We received your project inquiry and will review the details.\n\nYour message:\n${message}\n\nWe’ll get back to you by email. You can reply to this message if there is anything else we should know.\n\nBRODEVS STUDIOS`,
      html: emailShell({
         preheader: "Thanks for reaching out. We received your project inquiry.",
         label: "Message received",
         title: "Thanks for reaching out.",
         intro: `Hi ${safeName}, thanks for getting in touch with BRODEVS STUDIOS. Your project inquiry is with us.`,
         content,
         footer: "Creative digital experiences, thoughtfully designed and built.",
      }),
   };
}
