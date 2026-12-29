// Treatment pop-ups: rest the mouse on a button that opens a specific Jane treatment
// and its description from Jane appears after a short delay.
// Any link to .../staff_member/<person>/treatment/<number> gets one if it is listed here.
// The wording is copied from Jane (Dec 29, 2026). If it changes in Jane, change it here too.
(function () {
  var TREATMENTS = {
    // "person/treatment": [name, length, description]
    "1/1": ["Chiropractic Initial Assessment", "60 minutes", "Select this option if this is your first Chiropractic visit, at Naturally Balanced or if you have not been in for 2+ years."],
    "1/242": ["Chiropractic Initial Assessment- Extended", "90 minutes", "Select this option if this is your first Chiropractic visit at Naturally Balanced and you know you will require a longer intake due to the complexity of your symptoms."],
    "1/240": ["Menopause Consultation", "60 minutes", "For perimenopause and menopause concerns. We review your symptoms, identify contributing factors, and discuss options for care. A written summary is included. Dr. Melissa Reinke is a Chiropractor and Menopause Society Certified Practitioner (MSCP). Eligible for chiropractic billing. *Virtual appointments are available for Alberta residents. Add “virtual” to the note after booking."],
    "1/3": ["Standard Visit- 20 min", "20 minutes", "Select this option for a standard chiropractic treatment. If it's been more than a year since your last visit, please book a 30 minute comprehensive visit. If it's been 2+ years since your last treatment, please book an Initial Assessment. 15% discount applicable for senior's and children under 12"],
    "1/135": ["Comprehensive Visit- 30 min", "30 minutes", "Please book this appointment if you have a new complaint, for a re-evaluation, if you require more time for your visit, or if you haven't had a chiropractic visit for over a year. If it's been 2+ years, please book an Initial Assessment"],
    "1/115": ["Extended Visit- 45-60 min", "", "This appointment is for current patients of Dr Melissa's who have been instructed to book this specific appointment length."],
    "1/224": ["Postpartum Virtual Check-In", "30 minutes", "This appointment type is a virtual option for existing patients to review postpartum recommendations with Dr Melissa"],
    "1/212": ["Post Cesarean Virtual Check-In", "30 minutes", "This appointment is a virtual option for existing patients to review recommendations post cesarean delivery."],
    "1/105": ["Orthotics Assessment", "30 minutes", "Available to existing patients only. Orthotics fee is $550 in addition to the appointment charge. Appointment includes biomechanics examination, foam casting, and ordering custom orthotics. If you are a new patient, please book a new assessment and add 'orthotics' to the appointment memo"],
    "23/188": ["Initial Laser Therapy Assessment", "60 minutes", "Select this option if this is your first time seeing Michelle for Laser Therapy. Appointment includes assessment and first treatment. This treatment is eligible for billing under Massage Therapy"],
    "24/144": ["Initial Intake- New Patients", "60 minutes", "This is a one hour in-depth consultation where Dr. Batting will review your health history and discuss your current health concerns. Any relevant physical exams will be completed. Together you will come up with your health goals."],
    "25/192": ["Pelvic Health Initial Assessment", "60 minutes", ""],
    "25/194": ["Pelvic Health Follow up", "45 minutes", ""],
    "25/199": ["Lactation/Torticollis Initial Assessment", "60 minutes", ""],
    "25/202": ["Hypermobility Assessment", "75 minutes", ""],
    "27/213": ["Initial Acupuncture Assessment", "90 minutes", "Please book this appointment type if you have NOT had an Initial Acupuncture Assessment with Dr. Tanya Kelloway"],
    "27/232": ["Pelvic Health Acupuncture Assessment", "90 minutes", "A comprehensive first visit focused on pelvic health (for new or existing patients). Includes intake, assessment, acupuncture treatment, and personalized guidance for concerns such as pelvic pain, bladder or bowel changes, hormonal symptoms, or postpartum recovery."],
    "27/214": ["Follow Up Acupuncture Treatment", "60 minutes", "If you have previously seen Dr. Tanya Kelloway for an Initial Acupuncture Assessment, please book this appointment type"],
    "27/225": ["Extended Acupuncture Treatment (1.5hour)", "90 minutes", "This is a 1.5 hour acupuncture treatment. If you have previously seen Dr. Tanya Kelloway for an Initial Acupuncture Assessment, you can book this appointment type"]
  };
  var DELAY = 500;
  var links = [];
  document.querySelectorAll('a[href*="janeapp.com"]').forEach(function (a) {
    var m = a.href.match(/staff_member\/(\d+)\/treatment\/(\d+)/);
    var t = m && TREATMENTS[m[1] + "/" + m[2]];
    if (t) links.push([a, t]);
  });
  if (!links.length) return;

  var style = document.createElement("style");
  style.textContent =
    ".treatment-pop{position:fixed;z-index:1100;width:340px;max-width:calc(100vw - 24px);padding:16px 18px;" +
    "background:#fff;color:#4a4a4a;border:1px solid #d9cfd2;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.18);" +
    "font-size:.95rem;line-height:1.5;text-align:left;opacity:0;visibility:hidden;transition:opacity .2s ease,visibility .2s}" +
    ".treatment-pop.show{opacity:1;visibility:visible}" +
    ".treatment-pop strong{display:block;color:#2f2f2f;font-size:1.02rem;font-weight:600}" +
    ".treatment-pop span{display:block;color:#6a6a6a;font-size:.9rem}" +
    ".treatment-pop p{margin:8px 0 0}";
  document.head.appendChild(style);

  var pop = document.createElement("div");
  pop.className = "treatment-pop";
  pop.id = "treatment-pop";
  pop.setAttribute("role", "tooltip");
  document.body.appendChild(pop);
  var timer, current;

  function add(tag, text) {
    if (!text) return;
    var el = document.createElement(tag);
    el.textContent = text;
    pop.appendChild(el);
  }

  function show(a, t) {
    hide();
    pop.textContent = "";
    add("strong", t[0]);
    add("span", t[1]);
    add("p", t[2]);
    var r = a.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 12));
    // above the button, so it doesn't cover the next row; below only if there is no room
    var top = r.top - h - 10;
    if (top < 8) top = r.bottom + 10;
    pop.style.left = left + "px";
    pop.style.top = top + "px";
    pop.classList.add("show");
    a.setAttribute("aria-describedby", pop.id);
    current = a;
  }

  function hide() {
    clearTimeout(timer);
    pop.classList.remove("show");
    if (current) current.removeAttribute("aria-describedby");
    current = null;
  }

  function hideSoon() {
    clearTimeout(timer);
    timer = setTimeout(hide, 200);
  }

  links.forEach(function (pair) {
    var a = pair[0], t = pair[1];
    // mouse only: on a phone, a tap goes straight to Jane, which shows the same text
    a.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer);
      if (current === a) return;
      timer = setTimeout(function () { show(a, t); }, DELAY);
    });
    a.addEventListener("pointerleave", hideSoon);
    a.addEventListener("focus", function () {
      if (a.matches(":focus-visible")) show(a, t);
    });
    a.addEventListener("blur", hide);
    a.addEventListener("click", hide);
  });
  pop.addEventListener("pointerenter", function () { clearTimeout(timer); });
  pop.addEventListener("pointerleave", hideSoon);
  window.addEventListener("scroll", hide, { passive: true });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
})();
