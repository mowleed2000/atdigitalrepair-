(function () {
    'use strict';

    var whatsappNumber = '442085799899';

    function fieldLabel(field) {
        if (field.labels && field.labels.length) {
            return field.labels[0].textContent.trim().replace(/\s+/g, ' ');
        }
        if (field.id) {
            var label = document.querySelector('label[for="' + field.id + '"]');
            if (label) return label.textContent.trim().replace(/\s+/g, ' ');
        }
        return field.name || field.id || 'Details';
    }

    function handleEnquiry(event) {
        var form = event.target;
        if (!form || !form.matches('form.enquiry-form')) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        var lines = ['Hello, I would like to make an enquiry:'];
        Array.prototype.forEach.call(form.elements, function (field) {
            if (!field.name && !field.id) return;
            if (field.name === 'access_key' || field.name === 'subject' || field.disabled || field.type === 'submit' || field.type === 'button') return;
            if ((field.type === 'radio' || field.type === 'checkbox') && !field.checked) return;
            if (!String(field.value || '').trim()) return;

            lines.push(fieldLabel(field) + ': ' + String(field.value).trim());
        });

        var subject = form.querySelector('input[name="subject"]');
        if (subject && subject.value.trim()) lines.splice(1, 0, 'Enquiry: ' + subject.value.trim());

        var url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    document.addEventListener('submit', handleEnquiry, true);
    window.handleEnquiry = handleEnquiry;
})();

