/**
 * Contact form backend for shubhamawasthi07.github.io
 * Sends mail through your own Gmail. No third-party service.
 *
 * SETUP (about 3 minutes)
 *  1. Go to https://script.google.com  ->  New project
 *  2. Delete the sample code, paste this file in, name it "Portfolio contact"
 *  3. Deploy  ->  New deployment  ->  gear icon  ->  Web app
 *       Execute as:        Me (lkoshubham98@gmail.com)
 *       Who has access:    Anyone
 *  4. Deploy  ->  Authorize access  ->  pick your account
 *       Google warns "Google hasn't verified this app" because it is your
 *       own unpublished script. Advanced -> Go to Portfolio contact (unsafe).
 *       It is your script; the warning is about publisher verification only.
 *  5. Copy the Web app URL. It ends in /exec
 *  6. Paste it into data-endpoint="" on the <form> in index.html
 *
 * Re-deploying after an edit: Deploy -> Manage deployments -> pencil ->
 * Version: New version -> Deploy. The URL stays the same.
 */

var TO = 'lkoshubham98@gmail.com';

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // honeypot: bots fill every field, people never see this one
    if (p.company) return ok();

    var name = String(p.name || '').trim();
    var mail = String(p.email || '').trim();
    var msg  = String(p.message || '').trim();

    if (!name || !mail || !msg) return ok();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return ok();

    // cap sizes so a bad actor cannot post a novel
    name = name.slice(0, 120);
    mail = mail.slice(0, 160);
    msg  = msg.slice(0, 5000);

    MailApp.sendEmail({
      to: TO,
      subject: 'Portfolio enquiry from ' + name,
      replyTo: mail,
      name: 'Portfolio contact form',
      body: 'Name:    ' + name + '\n' +
            'Email:   ' + mail + '\n' +
            'Sent:    ' + new Date().toString() + '\n\n' +
            msg + '\n'
    });

    return ok();
  } catch (err) {
    return ok();   // never leak internals to the page
  }
}

function doGet() {
  return ContentService.createTextOutput('ok');
}

function ok() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Run this once from the editor to check mail delivery. */
function testSend() {
  MailApp.sendEmail(TO, 'Portfolio form test', 'If this arrives, the script works.');
}
