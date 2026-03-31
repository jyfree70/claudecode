// Design Ref: §7 — Copy button interaction using navigator.clipboard
// Plan SC: 모든 코드 블록에 복사 버튼 작동

document.addEventListener('DOMContentLoaded', function () {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const codeEl = btn.closest('.code-block').querySelector('code');
      const text = codeEl.innerText;

      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = '복사됨!';
        btn.classList.add('copied');

        setTimeout(function () {
          btn.textContent = '복사';
          btn.classList.remove('copied');
        }, 1500);
      }).catch(function () {
        // fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        btn.textContent = '복사됨!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = '복사';
          btn.classList.remove('copied');
        }, 1500);
      });
    });
  });
});
