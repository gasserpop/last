// ✅ الكتابة المتحركة
if (document.getElementById('typed')) {
  new Typed('#typed', {
    strings: ["Your Vision . Our Edit . One Viral Outcome"],
    typeSpeed: 50,
    backSpeed: 20,
    loop: true
  });
}

// ✅ تأثيرات عند السحب
window.addEventListener('scroll', function () {
  const header = document.querySelector('.head');
  const tyt = document.querySelector(".tyt");
  const isMobile = window.innerWidth <= 768;
  const trigger = isMobile ? 200 : 600;

  if (window.scrollY > trigger) {
    header?.classList.add('blur');
    tyt?.classList.add('visible');
  } else {
    header?.classList.remove('blur');
    tyt?.classList.remove("visible");
  }
});

// ✅ إعادة الصفحة لأعلى عند إعادة التحميل
window.onbeforeunload = () => window.scrollTo(0, 0);

// ✅ تفعيل الأنيميشن عند الظهور
window.addEventListener("scroll", () => {
  document.querySelectorAll(".section").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// ✅ نموذج الحجز + إرسال البيانات إلى Google Sheets
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const submitBtn = this.querySelector("button");
    submitBtn.disabled = true;
    submitBtn.innerText = "جاري الإرسال...";

    fetch('https://script.google.com/macros/s/AKfycbxOXa_06UrM3ZSWIOh7VUTw9ZeT9-XB45SuKSiLuQKAyAWUQGkYInthNBJice-K63QEUA/exec', {
      method: 'POST',
      body: new FormData(this)
    })
    .then(() => {
      const successMsg = document.createElement("p");
      successMsg.innerText = "تم الإرسال بنجاح ✅";
      successMsg.style.color = "green";
      this.appendChild(successMsg);

      setTimeout(() => {
        successMsg.remove();
        submitBtn.disabled = false;
        submitBtn.innerText = "إرسال الحجز";
        this.reset();
      }, 4000);
    })
    .catch(() => {
      submitBtn.disabled = false;
      submitBtn.innerText = "إرسال الحجز";
      alert("❌ فشل في إرسال البيانات");
    });
  });
}

// ✅ دالة عرض الفيديو حسب نوع الرابط
function renderVideo(link) {
  if (link.includes('youtube.com') || link.includes('youtu.be')) {
    const videoId = link.includes('v=') ? link.split('v=')[1].split('&')[0] : link.split('/').pop();
    return `<iframe width="300" height="400" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>`;
  } else if (link.endsWith('.mp4')) {
    return `<video width="300" height="400" controls><source src="${link}" type="video/mp4"></video>`;
  } else {
    return `<a href="${link}" target="_blank" style="color:white; font-size:18px;">🎬 مشاهدة الفيديو</a>`;
  }
}

// ✅ تحميل الريلز من Google Sheets
function loadReels() {
  const container = document.getElementById('reels');
  if (!container) return;

  fetch('https://script.google.com/macros/s/AKfycbweJeRgZL-q5NWLbdXGnR9qacC9oM1ml8MM7aCYpe5hUahcrDq_yyzZxWlknsZ4bc6A/exec')
    .then(res => res.json())
    .then(data => {
      const reels = data.data || data;
      container.innerHTML = '';
      reels.forEach(item => {
        if (item.link) {
          const div = document.createElement('div');
          div.classList.add('reel-box');
          div.innerHTML = renderVideo(item.link);
          container.appendChild(div);
        }
      });
    })
    .catch(err => {
      console.error("خطأ في تحميل الريلز:", err);
      container.innerHTML = "<p style='color:red;'>تعذر تحميل الريلز.</p>";
    });
}

// ✅ عداد العملاء عند السحب
function animateCounter(id, target, duration) {
  let element = document.getElementById(id);
  let start = 0;
  let startTime = null;

  function updateCounter(timestamp) {
    if (!startTime) startTime = timestamp;
    let progress = timestamp - startTime;
    let value = Math.min(Math.floor((progress / duration) * target), target);
    element.textContent = value;
    if (value < target) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

const triggerLaptop = 1200;
function checkScroll() {
  const scrollY = window.scrollY;
  const isLaptop = window.innerWidth > 768;

  if (isLaptop && scrollY >= triggerLaptop) {
    animateCounter("clients-count", 500, 1500);
    window.removeEventListener("scroll", checkScroll);
  }
}

window.addEventListener("scroll", checkScroll);

// ✅ تشغيل عند تحميل الصفحة
window.onload = () => {
  loadReels();
};
