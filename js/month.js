const date = new Date();
const persianDate = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Tehran',
    weekday: 'long'
});
const parts = persianDate.formatToParts(date);
const getPart = (type) => parts.find((part) => part.type === type)?.value ?? '';
const toAsciiDigits = (value) =>
    value.replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit));

document.getElementById("weekday").textContent = getPart('weekday');
document.getElementById("date").textContent = getPart('day');
document.getElementById("month-year").textContent = 
`${getPart('month')} ${getPart('year')}`;

// month-view
// count how many divs to insert! 
// just month index experiments..
const persianMonthDate = new Intl.DateTimeFormat('fa-IR' , {
    month: 'numeric',
    timeZone: 'Asia/Tehran'
});
const monthParts = persianMonthDate.formatToParts(date);
const getMonthParts = (type) => monthParts.find((monthPart) => monthPart.type === type)?.value ?? '';
const month = Number(toAsciiDigits(getMonthParts('month')));
const current_year_in_popup = Number(toAsciiDigits(getPart('year')));
const current_month_in_popup = month;
const currentDay = Number(toAsciiDigits(getPart('day')));

//console.log("month index? : " + getMonthParts('month')) // it's working omg!
//console.log("here : " + month); // numbers are now in eng.

let mv = document.getElementById("month-view-grid");
let month_days_count = 0;
const leapYears = [1403, 1408, 1412, 1416, 1420, 1424];
// I need to know which day the month starts!
let first_day_of_month = new Date(
    date.getFullYear(),
    date.getMonth(),
    1
);//it's in english but the days all over the world is the same so lets use it!
let last_day_of_month = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0
);
const dayNames = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
//console.log(dayNames[first_day_of_month.getDay() + 2]) // for some reason it's 2 days off but let's ignore it for now.


//console.log(`first day of this month = ${getPart('month').length}`);
/* اگر سال مد نظر بر 4 بخش پذیر باشد آن سال کبیسه است.
اگر ساhل مد نظر علاوه بر 4 بر 100 هم بخش پذیر باشد آن سال، سال کبیسه نخواهد بود.
اگر عدد مورد نظر بر 400 بخش پذیر باشد آن سال کبیسه خواهد بود.*/
if (month === 12 && leapYears.includes(current_year_in_popup)) {month_days_count = 30}
else if (month === 12) {month_days_count = 29}
else if (month <= 6) {month_days_count = 31}
else if (month > 6) {month_days_count = 30}

for (let i = 1; i <= first_day_of_month.getDay() + 1; i++) {
    let empty_month_days = document.createElement("div");
    empty_month_days.classList.add("empty-month-days-style");
    mv.appendChild(empty_month_days);
}
let j = 0;
for (let i = first_day_of_month.getDay() + 2; i <= month_days_count + first_day_of_month.getDay() + 1; i++ ) {
    let month_days = document.createElement("div");
    j++;
    const dayNumber = document.createElement("div");
    dayNumber.classList.add("month-day-number");
    dayNumber.textContent = j.toLocaleString('fa-IR');
    const eventList = document.createElement("div");
    eventList.classList.add("month-day-events");
    eventList.addEventListener("scroll", () => updateScrollHint(eventList));
    month_days.append(dayNumber, eventList);
    month_days.classList.add("month-view-style");
    month_days.dataset.date = `${current_year_in_popup}-${String(current_month_in_popup).padStart(2, '0')}-${String(j).padStart(2, '0')}`;
    if (j === currentDay) {
        month_days.classList.add("current-day");
        month_days.setAttribute("aria-current", "date");
    }
    mv.appendChild(month_days);
}
const filledMonthCells = month_days_count + first_day_of_month.getDay() + 1;
const calendarCellCount = Math.ceil(filledMonthCells / 7) * 7;
for (let i = filledMonthCells; i < calendarCellCount; i++) {
    let empty_month_days = document.createElement("div");
    empty_month_days.classList.add("empty-month-days-style");
    mv.appendChild(empty_month_days);
}



function updateScrollHint(element) {
    element.classList.toggle(
        "has-more",
        element.scrollTop + element.clientHeight < element.scrollHeight - 1
    );
}

mv.addEventListener("scroll", () => updateScrollHint(mv));
window.addEventListener("resize", () => {
    updateScrollHint(mv);
    mv.querySelectorAll(".month-day-events").forEach(updateScrollHint);
});
requestAnimationFrame(() => {
    updateScrollHint(mv);
    mv.querySelectorAll(".month-day-events").forEach(updateScrollHint);
});

// CALENDER POPUP ----------------------------------------------------------------------------------------------------
let current_month = document.getElementById("current-month").innerText = `${getPart('month')}  ${getPart('year')}`;
let cg = document.getElementById('calender-grid');
for (let i = 1; i <= first_day_of_month.getDay() + 1; i++) {
    let popup_grid_cells = document.createElement("span");
    popup_grid_cells.classList.add("popup-grid-cells-empty-style");
    cg.appendChild(popup_grid_cells);
} 
j = 0;
for(let i = first_day_of_month.getDay() + 2; i <= month_days_count + first_day_of_month.getDay() + 1; i++) {
    let popup_grid_cells = document.createElement("span");
    j++;
    popup_grid_cells.innerText = j.toLocaleString('fa-IR');
    popup_grid_cells.classList.add("popup-grid-cells-style");
    popup_grid_cells.classList.add("hoverEffect");
    popup_grid_cells.dataset.date = `${current_year_in_popup}-${String(current_month_in_popup).padStart(2, '0')}-${String(j).padStart(2, '0')}`;
    cg.appendChild(popup_grid_cells);
}
// CALENDER POPUP - actually working on the js now
const overlay = document.getElementById('darkOverlay');
document.getElementById("open-event-btn").addEventListener("click", open_event);
document.getElementById("close_event_btn").addEventListener("click", close_event_btn);
function open_event() {overlay.classList.remove('hidden')};
function close_event_btn() {
    alert("آیا از بستن مطمعن هستید؟ تغییرات شما ذخیره نشده است.")
    overlay.classList.add('hidden')
};

const selected_date = document.getElementById('selected-date');
const calender_popup = document.getElementById('calender-popup');
const close_btn_popup = document.getElementById('close-btn-popup');
selected_date.addEventListener("click", open_popup_calender);
close_btn_popup.addEventListener("click", close_popup_calender);
function open_popup_calender() {calender_popup.classList.remove('hidden')};
function close_popup_calender() {calender_popup.classList.add('hidden')};

//for actually selecting a date from the popup.
cg.querySelectorAll(".popup-grid-cells-style").forEach(day => {
    day.addEventListener("click", () => {
        const year = current_year_in_popup.toLocaleString("fa-IR", { useGrouping: false });
        const month = current_month_in_popup.toLocaleString("fa-IR", { useGrouping: false });
        selected_date.value = `${day.innerText} / ${month} / ${year}`;
        selected_date.dataset.date = day.dataset.date;
        close_popup_calender();
    });
});

document.getElementById("add-event-btn").addEventListener("click", add_event);
function add_event() {
    const title = document.getElementById("event-title").value.trim();
    const selectedDate = selected_date.dataset.date;
    const details = document.getElementById("event-details").value.trim();

    if (!selectedDate) {
        alert("لطفاً تاریخ را انتخاب کنید.");
        return;
    }
    if (!title) {
        alert("لطفاً عنوان را وارد کنید.");
        return;
    }

    const matchingDay = mv.querySelector(`.month-view-style[data-date="${selectedDate}"]`);
    if (!matchingDay) {
        alert("تاریخ انتخاب‌شده در ماه نمایش‌داده‌شده پیدا نشد.");
        return;
    }

    // to save in indexedDB - title, matchingDay, details
    const event = {
        id: crypto.randomUUID(),
        title: title,
        date: selectedDate,
        details: details
    };

    // CONNECT TO THE DATABASE !
    if (!db) {
        console.error("Database is not ready yet!");
        return;
    }
    const transaction = db.transaction("agenda", "readwrite");
    const store = transaction.objectStore("agenda");

    store.add(event);

    displayEvent(event);

}
function displayEvent(event) {
    const matchingDay = mv.querySelector(
        `.month-view-style[data-date="${event.date}"]`
    );

    if (!matchingDay) return;

    const eventTitle = document.createElement("div");
    eventTitle.classList.add("month-event-title");
    eventTitle.textContent = event.title;

    const eventList = matchingDay.querySelector(".month-day-events");
    eventList.appendChild(eventTitle);
    updateScrollHint(eventList);
    overlay.classList.add("hidden");
}

function loadEvents() {
    const transaction = db.transaction("agenda", "readonly");
    const store = transaction.objectStore("agenda");

    const request = store.getAll();

    request.onsuccess = () => {
        const events = request.result;

        events.forEach(event => {
            displayEvent(event);
        });
    };
}