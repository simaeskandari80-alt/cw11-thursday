import { El } from '../utils/el';
export function Form() {
  function add() {
    let userName = document.getElementById('userName').value;
    let email = document.getElementById('email').value;
    let remember = document.getElementById('remember').checked;
    if (remember && email && userName) {
      localStorage.setItem('user_info', JSON.stringify({ userName, email }));
    } else if (email && userName) {
      sessionStorage.setItem('user_info', JSON.stringify({ userName, email }));
    } else {
      document.querySelector('span').classList.remove('hidden');
    }

    console.log(
      'userName:' + userName,
      '\n email:' + email,
      '\n remember:' + remember
    );
  }
  return El({
    element: 'form',
    className:
      'flex flex-col-reverse md:flex-row items-center justify-center w-full h-screen md:h-1/2 md:w-1/2  gap-2 px-16 py-24 bg-black/5 backdrop-blur-lg border border-white/20 shadow-lg rounded-lg',
    children: [
      El({
        element: 'div',
        className:
          'flex flex-col gap-2 w-full sm:w-1/2 items-center justify-center lg:w-1/2 md:w-1/2 md:flex ',
        children: [
          El({
            element: 'label',
            innerHTML: 'userName',
            className: 'text-cyan-400 w-full text-start',
          }),
          El({
            element: 'input',
            type: 'text',
            className:
              'border border-gray-500 outline-none rounded-lg p-2 w-full bg-white',
            placeholder: 'enter userName',
            id: 'userName',
          }),
          El({
            element: 'lable',
            innerHTML: 'Email',
            className: 'text-cyan-400 w-full text-start',
          }),
          El({
            element: 'input',
            className:
              'border border-gray-500 outline-none rounded-lg p-2 w-full bg-white',
            placeholder: 'enter Email',
            id: 'email',
          }),
          El({
            element: 'div',
            className:
              'flex flex-row-reverse justify-center items-center gap-1',
            children: [
              El({
                element: 'lable',
                innerHTML: 'Remember Me',
                className: 'text-cyan-400',
              }),
              El({
                element: 'input',
                type: 'checkbox',
                id: 'remember',
                // value: false,
              }),
            ],
          }),
          El({
            element: 'span',
            className: 'text-red-500 hidden',
            innerHTML: 'user name and email is required',
          }),
          El({
            element: 'button',
            innerHTML: 'submit',
            className:
              'bg-gray-500 hover:bg-gray-600 text-center text-white rounded-lg p-2 w-full',
            eventListener: [
              {
                event: 'click',
                callback: e => {
                  e.preventDefault();
                  add();
                },
              },
            ],
          }),
        ],
      }),
      El({
        element: 'img',
        src: '../../public/assets/svg/Secure data-pana.svg',
        className: 'w-full sm:w-1/2 md:w-1/2',
      }),
    ],
  });
}
