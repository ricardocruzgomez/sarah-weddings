const dialog = document.querySelector('#inquiry');
const form = document.querySelector('#request');
const result = document.querySelector('#result');
const summary = document.querySelector('#summary');
const status = document.querySelector('#status');

const recipient = 'support@sarahclarkweddings.com';

let mode = 'Inquiry';

document.querySelectorAll('[data-mode], [data-package]')
    .forEach(button => {
        button.addEventListener('click', () => {
            mode = button.dataset.mode || 'Booking request';

            document.querySelector('#form-title').textContent = mode;

            if (button.dataset.package) {
                form.elements.Ceremony.value = button.dataset.package;
            }

            result.hidden = true;
            status.textContent = '';

            dialog.showModal();
        });
    });

document.querySelector('.close')
    .addEventListener('click', () => {
        dialog.close();
    });

form.addEventListener('submit', event => {
    event.preventDefault();

    const details = Array.from(new FormData(form))
        .filter(([, value]) => value)
        .map(([key, value]) => key + ': ' + value)
        .join('\n');

    const subject = 'Sarah Clark Weddings - ' + mode;

    const body =
        'Hello Sarah,\n\n' +
        'I would like to inquire about your wedding services.\n\n' +
        'Request type: ' + mode + '\n\n' +
        details +
        '\n\nThank you!';

    summary.value = body;
    result.hidden = false;

    const mailto =
        'mailto:' + recipient +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

    status.textContent =
        'Your email application should open with your completed inquiry. ' +
        'Please click Send in your email application. ' +
        'If it does not open, copy your request and email it to ' +
        recipient + '.';

    window.location.href = mailto;
});

document.querySelector('#copy')
    .addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(summary.value);

            status.textContent =
                'Request copied. Please email it to ' + recipient + '.';
        } catch {
            summary.select();

            status.textContent =
                'Select and copy the request manually.';
        }
    });

document.querySelectorAll('.package')
    .forEach(card => {
        card.addEventListener('click', event => {
            if (!event.target.closest('button')) {
                card.querySelector('[data-package]').click();
            }
        });
    });
