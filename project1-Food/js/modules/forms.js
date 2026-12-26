import { closeModal, openModal } from "./modal";
function forms(formSelector,modalTimerId) {
    // Forms

    const forms = document.querySelectorAll(formSelector);
    const message = {
        success: "Дякую! Це демо-сайт, тому заявка нікуди не відправлена",
    };

    forms.forEach(item => {
        bindPostData(item);
    });
 


    function bindPostData(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Навчальний макет без сервера: дані форми нікуди не відправляються,
            // і повідомлення каже про це прямо.
            showThanksModal(message.success);
            form.reset();
        });
    }

    function showThanksModal(message) {
        const prevModalDialog = document.querySelector('.modal__dialog');

        prevModalDialog.classList.add('hide');
        openModal(".modal",modalTimerId);

        const thanksModal = document.createElement('div');
        thanksModal.classList.add('modal__dialog');
        thanksModal.innerHTML = `
            <div class="modal__content">
                <div class="modal__close" data-close>×</div>
                <div class="modal__title">${message}</div>
            </div>
        `;
        document.querySelector('.modal').append(thanksModal);
        setTimeout(() => {
            thanksModal.remove();
            prevModalDialog.classList.add('show');
            prevModalDialog.classList.remove('hide');
            closeModal(".modal");
        }, 4000);
    }
}

export default forms;
