// The address is assembled at runtime so it never appears as one string in the
// page source or bundle, which keeps simple address scrapers from harvesting it.
const user = "hello";
const domain = ["danielszurek", "com"].join(".");

export const EMAIL = `${user}@${domain}`;
export const MAILTO = `mailto:${EMAIL}`;

// Builds a vCard in the browser so visitors can save the contact in one tap.
export const downloadVCard = () => {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Szurek;Daniel;;;",
    "FN:Daniel Szurek",
    `EMAIL;TYPE=INTERNET,PREF:${EMAIL}`,
    "URL:https://www.danielszurek.com",
    "X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/danielszurek",
    "X-SOCIALPROFILE;TYPE=github:https://github.com/dszurek",
    "END:VCARD",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([card], { type: "text/vcard" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Daniel-Szurek.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
