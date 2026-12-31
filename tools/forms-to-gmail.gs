/**
 * ŪSET website forms → Gmail.
 * Runs in your own Google account and emails every website form, with attached files,
 * to the Gmail account that owns this script. No email address is written here.
 *
 * Set-up: script.google.com → New project → paste this file → Deploy → New deployment →
 * Web app · Execute as: Me · Who has access: Anyone → Deploy → copy the Web app URL (ends in /exec).
 */
var MAX_FILE_BYTES = 10 * 1024 * 1024;
var CONTACT = ['name', 'email', 'contact', 'whatsapp', 'phone'];
var ABOUT = ['offering', 'pathway', 'interest', 'topic'];
var LABELS = { name: 'Name', email: 'Email', contact: 'Email or WhatsApp', whatsapp: 'WhatsApp', phone: 'Phone', offering: 'Interested in', pathway: 'Interested in', interest: 'Interested in', topic: 'Topic', message: 'Message', hopes: 'What they hope to learn', page: 'Sent from page' };

function doPost(e) {
  try {
    var msg = JSON.parse(e.postData.contents);
    var data = msg.data || {};
    var type = clean(msg.type || 'form', 60);

    var person = data.customer || data;
    var contact = section(person, CONTACT);
    var about = section(data, ABOUT);
    var rest = section(data, Object.keys(data).filter(function (key) {
      return CONTACT.indexOf(key) < 0 && ABOUT.indexOf(key) < 0 && key !== 'customer';
    }));
    if (data.customer) rest = rest.concat(section(person, Object.keys(person).filter(function (key) { return CONTACT.indexOf(key) < 0; })));
    var topic = clean(data.offering || data.pathway || data.interest || data.topic || type, 80);

    var files = (msg.files || []).slice(0, 5).map(function (f) {
      var bytes = Utilities.base64Decode(f.content);
      if (bytes.length > MAX_FILE_BYTES) throw new Error('File too large');
      return Utilities.newBlob(bytes, clean(f.type || 'application/octet-stream', 100), clean(f.name || 'file', 120));
    });

    var options = { name: 'ŪSET website', attachments: files };
    var from = String(person.email || person.contact || '').trim();
    if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(from)) options.replyTo = from;

    var who = clean(person.name || from || '', 80);
    MailApp.sendEmail(
      Session.getEffectiveUser().getEmail(),
      'ŪSET website: ' + topic + (who ? ' from ' + who : ''),
      [
        'CONTACT\n' + (contact.join('\n') || 'No contact details given'),
        'REQUEST\n' + ['Form: ' + type].concat(about).join('\n'),
        rest.length ? 'DETAILS\n' + rest.join('\n\n') : ''
      ].filter(Boolean).join('\n\n') + '\n\nSent: ' + new Date().toString(),
      options
    );
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  }
}

/** Run this once from the editor to give permission and get a test email. */
function sendTest() {
  var result = doPost({ postData: { contents: JSON.stringify({ type: 'test', data: { name: 'Test', email: 'test@example.com', message: 'Your website forms can reach this inbox.' } }) } });
  Logger.log(result.getContent());
}

function section(data, keys) {
  return keys.slice(0, 40).map(function (key) {
    var value = data[key];
    if (value === null || value === undefined || value === '') return null;
    if (typeof value === 'object') value = JSON.stringify(value, null, 2);
    return clean(LABELS[key] || key, 60) + ': ' + String(value).slice(0, 5000);
  }).filter(Boolean);
}
function clean(value, max) { return String(value).replace(/[\r\n\t]+/g, ' ').slice(0, max); }
function reply(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
