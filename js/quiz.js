const questions = [
  {q:'Kamu menerima pesan berantai yang menyebutkan kabar mengejutkan. Apa tindakan terbaik?',a:['Langsung meneruskannya ke semua grup','Memeriksa sumber dan kebenarannya terlebih dahulu','Mengubah judulnya agar menarik','Menyebarkannya sambil menulis “belum tentu benar”'],correct:1,why:'Prinsip tabayyun mengajarkan kita memeriksa kabar sebelum mempercayai atau menyebarkannya.'},
  {q:'Teman mengirim foto pribadi seseorang ke grup tanpa izin. Sikap yang tepat adalah...',a:['Ikut menyebarkannya','Menyimpan lalu mengunggahnya','Tidak ikut menyebarkan dan mengingatkan untuk menghormati privasi','Menjadikannya bahan lelucon'],correct:2,why:'Amanah dan tanggung jawab berarti menghormati privasi serta tidak menyalahgunakan informasi orang lain.'},
  {q:'Seseorang berbeda pendapat denganmu di media sosial. Apa yang sebaiknya dilakukan?',a:['Membalas dengan hinaan','Mengajak orang lain menyerangnya','Menyebarkan data pribadinya','Menanggapi dengan santun atau memilih tidak membalas'],correct:3,why:'Menjaga lisan juga berlaku saat mengetik. Perbedaan pendapat tidak membenarkan hinaan atau perundungan.'},
  {q:'Apa contoh perilaku bertanggung jawab di dunia digital?',a:['Memastikan isi dan sumber sebelum membagikan informasi','Membuat akun palsu untuk menipu','Mengambil karya orang tanpa izin','Menyebarkan tangkapan layar percakapan pribadi'],correct:0,why:'Tanggung jawab digital mencakup memeriksa informasi dan mempertimbangkan dampak tindakan kita.'},
  {q:'Apa yang sebaiknya dilakukan jika tidak yakin suatu informasi benar?',a:['Tetap membagikannya agar tidak ketinggalan','Menambahkan cerita sendiri','Menunda membagikan dan mencari sumber tepercaya','Menganggap semua informasi di internet benar'],correct:2,why:'Jika belum yakin, jangan sebarkan. Cari klarifikasi dari sumber yang dapat dipercaya.'}
];
let current = 0, score = 0, selected = null, locked = false;
const questionText = document.getElementById('questionText');
const answerList = document.getElementById('answerList');
const questionCount = document.getElementById('questionCount');
const quizProgress = document.getElementById('quizProgress');
const scorePreview = document.getElementById('scorePreview');
const feedback = document.getElementById('quizFeedback');
const nextButton = document.getElementById('nextQuestion');
const quizBox = document.getElementById('quizBox');
const quizResult = document.getElementById('quizResult');
function renderQuestion() {
  const item = questions[current];
  selected = null; locked = false;
  questionCount.textContent = `PERTANYAAN ${current + 1} DARI ${questions.length}`;
  quizProgress.style.width = `${(current + 1) / questions.length * 100}%`;
  scorePreview.textContent = `NILAI: ${score}`;
  questionText.textContent = item.q;
  feedback.textContent = '';
  nextButton.disabled = true;
  nextButton.innerHTML = current === questions.length - 1 ? 'Lihat hasil →' : 'Jawab & lanjut →';
  answerList.innerHTML = '';
  item.a.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector('span:last-child').textContent = answer;
    button.addEventListener('click', () => {
      if (locked) return;
      selected = index;
      document.querySelectorAll('.answer-option').forEach(option => option.classList.remove('selected'));
      button.classList.add('selected');
      nextButton.disabled = false;
    });
    answerList.appendChild(button);
  });
}
nextButton.addEventListener('click', () => {
  if (selected === null || locked) return;
  locked = true;
  const item = questions[current];
  const options = [...document.querySelectorAll('.answer-option')];
  options[item.correct].classList.add('correct');
  if (selected === item.correct) {
    score++;
    feedback.textContent = `✓ Benar! ${item.why}`;
    feedback.style.color = '#287b4c';
  } else {
    options[selected].classList.add('wrong');
    feedback.textContent = `Belum tepat. ${item.why}`;
    feedback.style.color = '#a45e4f';
  }
  scorePreview.textContent = `NILAI: ${score}`;
  nextButton.textContent = current === questions.length - 1 ? 'Lihat hasil →' : 'Pertanyaan berikutnya →';
  nextButton.disabled = false;
  nextButton.onclick = () => {
    nextButton.onclick = null;
    current++;
    if (current < questions.length) renderQuestion();
    else showResult();
  };
});
function showResult() {
  quizBox.hidden = true;
  quizResult.hidden = false;
  document.getElementById('finalScore').textContent = `${score}/${questions.length}`;
  const title = document.getElementById('resultTitle');
  const message = document.getElementById('resultMessage');
  if (score === 5) {
    title.textContent = 'Luar biasa!';
    message.textContent = 'Kamu menjawab semua pertanyaan dengan benar. Terus terapkan etika digital yang baik!';
  } else if (score >= 3) {
    title.textContent = 'Bagus, terus belajar!';
    message.textContent = 'Pemahamanmu sudah cukup baik. Baca kembali materi dan praktikkan dalam aktivitas digital sehari-hari.';
  } else {
    title.textContent = 'Ayo belajar lagi!';
    message.textContent = 'Tidak apa-apa. Pelajari materi tabayyun, amanah, dan menjaga lisan, lalu coba kuis sekali lagi.';
  }
}
document.getElementById('restartQuiz').addEventListener('click', () => {
  current = 0; score = 0;
  quizResult.hidden = true;
  quizBox.hidden = false;
  nextButton.onclick = null;
  renderQuestion();
});
renderQuestion();
