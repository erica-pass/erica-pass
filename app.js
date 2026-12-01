const byId = id => document.getElementById(id);
const categoryColors = { 양식: "orange", 중식: "rose", 일식: "teal", 한식: "mint", 카페: "blue", 디저트: "violet", 놀거리: "orange", 술집: "violet", "생활·건강": "teal", "기타 외식": "blue" };
const noticeByCode = new Map(NOTICES.map(notice => [notice.code, notice]));
const sourceUrl = (code, slide = 1) => "https://www.instagram.com/p/" + encodeURIComponent(code) + "/" + (slide > 1 ? "?img_index=" + slide : "");
const distinctShops = items => new Set(items.map(item => searchKey(item.name))).size;
function noticesFor(college) { return NOTICES.filter(notice => notice.college === college.id); }

function renderNotices() {
  const notices = noticesFor(selectedCollege);
  byId("notice-summary").textContent = "학생회 제휴 공지 " + notices.length + "건";
  const list = byId("notice-list");
  list.replaceChildren();
  for (const notice of notices) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "source-link";
    link.href = sourceUrl(notice.code);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = notice.title + " ↗";
    item.append(link);
    const date = document.createElement("span");
    date.className = "source-date";
    date.textContent = [notice.published && "게시 "+notice.published, notice.period].filter(Boolean).join(" · ");
    item.append(date);
    list.append(item);
  }
}
let selectedCollege = null;
let selectedCategory = "전체";

// 공백이나 영문 대소문자가 달라도 검색되도록 입력과 대학명을 같은 방식으로 정리합니다.
function searchKey(text) {
  return text.normalize("NFC").replace(/[\s&·]+/g, "").toLowerCase();
}

function partnersFor(college) {
  return PARTNERS.filter(partner => noticeByCode.get(partner.post).college === college.id);
}

function renderColleges() {
  const query = searchKey(byId("college-search").value);
  const matches = COLLEGES.filter(college => [college.name, ...(collegeAliases[college.id] || [])].some(name => searchKey(name).includes(query)));
  const grid = byId("colleges");
  grid.replaceChildren();
  byId("college-count").textContent = matches.length + "개 대학";
  byId("no-colleges").hidden = matches.length !== 0;
  for (const college of matches) {
    const card = byId("college-template").content.firstElementChild.cloneNode(true);
    card.href = "#college/" + college.id;
    const icon = card.querySelector(".emblem");
    icon.textContent = college.symbol;
    icon.classList.add(college.color);
    card.querySelector(".college-name").textContent = college.name;
    const n = distinctShops(partnersFor(college));
    const count = noticesFor(college).length;
    card.querySelector(".college-count").textContent = (n ? "업체 " + n + "곳 · " : "") + "학생회 공지 " + count + "건";
    grid.append(card);
  }
}

// 먼저 대학에 속한 업체를 고른 뒤, 선택한 업종에 해당하는 업체만 보여 줍니다.
function renderPartners() {
  const all = partnersFor(selectedCollege);
  const query = searchKey(byId("shop-search").value);
  const matches = all.filter(partner => (selectedCategory === "전체" || partner.category === selectedCategory) && searchKey(partner.name).includes(query));
  const grid = byId("partners");
  grid.replaceChildren();
  byId("results-title").textContent = selectedCategory + " 업체";
  byId("partner-count").textContent = distinctShops(matches) + "곳";
  byId("no-partners").hidden = matches.length !== 0;
  byId("no-partners").querySelector("p").textContent = query ? "검색어와 일치하는 업체가 없어요." : all.length ? "이 업종에 입력된 업체가 없어요. 위의 학생회 공지도 확인할 수 있어요." : "업체별 혜택을 정리하고 있어요. 학생회 공지에서 제휴 원문을 볼 수 있어요.";
  byId("all-partners").hidden = all.length === 0;
  // 같은 대학의 같은 매장이 두 공지에 실릴 수 있어요. 혜택이 같을 때 카드를 하나로 묶습니다.
  const listings = new Map();
  for (const offer of matches) {
    const key = [searchKey(offer.name), offer.benefit, offer.terms || ""].join("|");
    if (!listings.has(key)) listings.set(key, []);
    listings.get(key).push(offer);
  }
  for (const offers of listings.values()) {
    const partner = offers[0];
    const card = byId("partner-template").content.firstElementChild.cloneNode(true);
    const category = card.querySelector(".shop-category");
    category.textContent = [...new Set(offers.map(offer => offer.category))].join(" · ");
    category.classList.add(categoryColors[partner.category] || "blue");
    card.querySelector("h3").textContent = partner.name;
    card.querySelector(".benefit").textContent = partner.benefit;
    const notice = noticeByCode.get(partner.post);
    const terms = card.querySelector(".terms");
    terms.textContent = [partner.terms, notice.conditions].filter(Boolean).join(" ");
    terms.hidden = !terms.textContent;
    card.querySelector(".context-line").textContent = notice.period ? "공지 기간 · " + notice.period : "적용 기간 · 원문 확인";
    const footer = card.querySelector(".detail-footer");
    const firstLink = footer.querySelector(".source-link");
    for (const [index, offer] of offers.entries()) {
      const link = index === 0 ? firstLink : firstLink.cloneNode(false);
      link.href = sourceUrl(offer.post, offer.slide);
      link.textContent = (offers.length > 1 ? offer.category + " 공지" : "학생회 공지") + " ↗";
      if (index > 0) footer.append(link);
    }
    if (partner.detailUrl) {
      const tableLink = firstLink.cloneNode(false);
      tableLink.href = partner.detailUrl;
      tableLink.textContent = "학생회 혜택표 ↗";
      footer.append(tableLink);
    }
    if (partner.detailsPending) card.querySelector(".benefit").classList.add("pending-note");
    grid.append(card);
  }
}

function selectCategory(category) {
  selectedCategory = category;
  for (const button of byId("filters").children) {
    button.setAttribute("aria-pressed", String(button.dataset.category === category));
  }
  renderPartners();
}

// 필터는 한 번만 생성합니다. 누를 때마다 목록만 갱신해 버튼의 키보드 포커스를 유지합니다.
for (const category of ["전체", ...CATEGORIES]) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.textContent = category;
  button.dataset.category = category;
  button.setAttribute("aria-controls", "partners");
  button.addEventListener("click", () => selectCategory(category));
  byId("filters").append(button);
}

// 주소의 #college/대학id를 읽으면 새로고침이나 브라우저의 뒤로 가기도 동작합니다.
function showPage(initial = false) {
  const previous = selectedCollege;
  selectedCollege = COLLEGES.find(college => location.hash === "#college/" + college.id) || null;
  byId("home").hidden = Boolean(selectedCollege);
  byId("college-page").hidden = !selectedCollege;
  if (selectedCollege) {
    byId("college-title").textContent = selectedCollege.name;
    const n = distinctShops(partnersFor(selectedCollege));
    byId("college-intro").textContent = n ? "업종을 고르면 해당 업체의 혜택을 볼 수 있어요." : "학생회가 게시한 제휴 공지를 확인하세요.";
    const semesterNote = byId("period-note");
    semesterNote.hidden = selectedCollege.id !== "lions";
    semesterNote.textContent = selectedCollege.id === "lions" ? "학생회 공지 5건은 모두 2026년 1학기 자료입니다. 2학기 적용 여부는 매장에 확인하세요." : "";
    byId("shop-search").value = "";
    renderNotices();
    byId("notice-sources").open = n === 0;
    document.title = selectedCollege.name + " · ERICA PASS";
    selectCategory("전체");
    if (!initial) byId("college-title").focus({preventScroll: true});
    window.scrollTo(0, 0);
    return;
  }
  document.title = "ERICA PASS · 단과대학 제휴 가이드";
  if (location.hash === "#directory") {
    byId("directory-title").focus({preventScroll: true});
    byId("directory").scrollIntoView();
  } else if (!initial && previous && location.hash !== "#home") {
    const card = document.querySelector('a[href="#college/' + previous.id + '"]');
    if (card) card.focus();
  } else if (!initial) {
    byId("home-title").focus({preventScroll: true});
    window.scrollTo(0, 0);
  }
}

byId("shop-search").addEventListener("input", renderPartners);
byId("college-search").addEventListener("input", renderColleges);
byId("clear-search").addEventListener("click", () => {
  byId("college-search").value = "";
  renderColleges();
  byId("college-search").focus();
});
byId("all-partners").addEventListener("click", () => {
  byId("shop-search").value = "";
  selectCategory("전체");
  byId("filters").firstElementChild.focus();
});
window.addEventListener("hashchange", () => showPage());
renderColleges();
showPage(true);
