// ── CONSTANTS ────────────────────────────────────────────────────
const DOCTORS = new Set(['김병우','권혜경','신다솜','전영훈']);
const DCOL  = {'김병우':'b','전영훈':'t','신다솜':'g','권혜경':'r'};
const DHEX  = {'김병우':'#1a5fa8','전영훈':'#0e7a5f','신다솜':'#5b3c88','권혜경':'#952130'};

// ── EMBEDDED TICKETS ─────────────────────────────────────────────
const T = {"베스트오브베스트 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "내맘대로패키지 10회": {"sessions": 10, "total": 209000, "per_session": 20900}, "프리미엄 내맘대로 5회": {"sessions": 5, "total": 273900, "per_session": 54780}, "모공내맘대로 5회": {"sessions": 5, "total": 418000, "per_session": 83600}, "내맘대로패키지 20회": {"sessions": 20, "total": 374000, "per_session": 18700}, "베스트오브베스트 10회": {"sessions": 10, "total": 759000, "per_session": 75900}, "[10] LDM물방울 리프팅 (100분) 10회": {"sessions": 10, "total": 429000, "per_session": 42900}, "[10] 이브시너지관리 (100분) 10회": {"sessions": 10, "total": 539000, "per_session": 53900}, "[10] LDM (12분) 10회": {"sessions": 10, "total": 605000, "per_session": 60500}, "[03] 리쥬란힐러 2cc + 아이리쥬란 1cc 3회": {"sessions": 3, "total": 869000, "per_session": 289660}, "[03] 리쥬란힐러 2cc + 크라이오셀 3회": {"sessions": 3, "total": 649000, "per_session": 216330}, "[03] 리쥬란아이 1cc + 크라이오셀 3회": {"sessions": 3, "total": 539000, "per_session": 179660}, "[03] 리쥬란HB플러스 1cc + 크라이오셀 3회": {"sessions": 3, "total": 742500, "per_session": 247500}, "[03] 리쥬란HB 2cc + 크라이오셀 3회": {"sessions": 3, "total": 1155000, "per_session": 385000}, "[03] 엘라비에 리투오 3회": {"sessions": 3, "total": 1749000, "per_session": 583000}, "[03] 셀르디엠 3회": {"sessions": 3, "total": 1749000, "per_session": 583000}, "[03] 쥬베룩볼륨 1병 3회": {"sessions": 3, "total": 1650000, "per_session": 550000}, "[03] 쥬베룩포텐자 3회": {"sessions": 3, "total": 1375000, "per_session": 458330}, "[03] PDRN포텐자 3회": {"sessions": 3, "total": 1045000, "per_session": 348330}, "[05] 피코토닝 5회": {"sessions": 5, "total": 319000, "per_session": 63800}, "[10] 피코토닝 10회": {"sessions": 10, "total": 462000, "per_session": 46200}, "[05] 피코토닝 + 비타민 5회": {"sessions": 5, "total": 374000, "per_session": 74800}, "[10] 피코토닝 + 비타민 10회": {"sessions": 10, "total": 572000, "per_session": 57200}, "[10] 피코토닝 + LDM 10회": {"sessions": 10, "total": 682000, "per_session": 68200}, "[10] 피코슈어토닝 10회": {"sessions": 10, "total": 979000, "per_session": 97900}, "[10] 피코슈어토닝 + 비타민 10회": {"sessions": 10, "total": 1089000, "per_session": 108900}, "[05] 클라리티레이저 5회": {"sessions": 5, "total": 495000, "per_session": 99000}, "[10] 클라리티레이저 10회": {"sessions": 10, "total": 869000, "per_session": 86900}, "[05] 여드름타파 5회": {"sessions": 5, "total": 429000, "per_session": 85800}, "[05] 여드름 + 스켈링 5회": {"sessions": 5, "total": 242000, "per_session": 48400}, "[03] 여드름 + 스켈링 + 크라이오 3회": {"sessions": 3, "total": 330000, "per_session": 110000}, "[03] 눈썹문신제거 3회": {"sessions": 3, "total": 273900, "per_session": 91300}, "[01] 문신제거 (명함크기) 1회": {"sessions": 1, "total": 306900, "per_session": 306900}, "[02] 레디어스 2회": {"sessions": 2, "total": 1639000, "per_session": 819500}, "[03] 레디어스 3회": {"sessions": 3, "total": 2200000, "per_session": 733330}, "[05] (남성) 젠틀맥스pro+ 쉐이빙 5회": {"sessions": 5, "total": 550000, "per_session": 110000}, "[05] (남성) 젠틀맥스pro+ 코밑+앞턱 5회": {"sessions": 5, "total": 275000, "per_session": 55000}, "[05] (남성) 젠틀맥스pro+ 겨드랑이 5회": {"sessions": 5, "total": 99000, "per_session": 19800}, "[05] (남성) 젠틀맥스pro+ 얼굴전체 5회": {"sessions": 5, "total": 770000, "per_session": 154000}, "[05] (남성) 젠틀맥스pro+ 가슴제모 (유륜포함) 5회": {"sessions": 5, "total": 660000, "per_session": 132000}, "[05] (남성) 젠틀맥스pro+ 유륜제모 5회": {"sessions": 5, "total": 330000, "per_session": 66000}, "[05] (남성) 젠틀맥스pro+ 배제모 5회": {"sessions": 5, "total": 770000, "per_session": 154000}, "[05] (남성) 젠틀맥스pro+ 배랫나루 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (남성) 젠틀맥스pro+ 뒷목/앞목 제모 5회": {"sessions": 5, "total": 385000, "per_session": 77000}, "[05] (남성) 젠틀맥스pro+ 헤어라인 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (남성) 젠틀맥스pro+ 브라질리언 5회": {"sessions": 5, "total": 1210000, "per_session": 242000}, "[05] (남성) 젠틀맥스pro+ 등전체제모 5회": {"sessions": 5, "total": 880000, "per_session": 176000}, "[05] (남성) 젠틀맥스pro+ 허벅지 5회": {"sessions": 5, "total": 759000, "per_session": 151800}, "[05] (남성) 젠틀맥스pro+ 종아리 5회": {"sessions": 5, "total": 649000, "per_session": 129800}, "[05] (남성) 젠틀맥스pro+ 팔상/팔하 5회": {"sessions": 5, "total": 649000, "per_session": 129800}, "[05] (여성) 젠틀맥스pro+ 인중제모 5회": {"sessions": 5, "total": 55000, "per_session": 11000}, "[05] (여성) 젠틀맥스pro+ 겨드랑이 5회": {"sessions": 5, "total": 55000, "per_session": 11000}, "[05] (여성) 젠틀맥스pro+ 겨+코 5회": {"sessions": 5, "total": 88000, "per_session": 17600}, "[05] (여성) 젠틀맥스pro+ 겨+코+종 5회": {"sessions": 5, "total": 495000, "per_session": 99000}, "[05] (여성) 젠틀맥스pro+ 얼굴전체 5회": {"sessions": 5, "total": 550000, "per_session": 110000}, "[05] (여성) 젠틀맥스pro+ 눈썹제모 5회": {"sessions": 5, "total": 176000, "per_session": 35200}, "[05] (여성) 젠틀맥스pro+ 가슴제모 5회": {"sessions": 5, "total": 550000, "per_session": 110000}, "[05] (여성) 젠틀맥스pro+ 유륜제모 5회": {"sessions": 5, "total": 165000, "per_session": 33000}, "[05] (여성) 젠틀맥스pro+ 배제모 5회": {"sessions": 5, "total": 550000, "per_session": 110000}, "[05] (여성) 젠틀맥스pro+ 배랫나루 5회": {"sessions": 5, "total": 275000, "per_session": 55000}, "[05] (여성) 젠틀맥스pro+ 뒷목 제모 5회": {"sessions": 5, "total": 275000, "per_session": 55000}, "[05] (여성) 젠틀맥스pro+ 헤어라인 5회": {"sessions": 5, "total": 330000, "per_session": 66000}, "[05] (여성) 젠틀맥스pro+ 브라질리언(항문포함) 5회": {"sessions": 5, "total": 550000, "per_session": 110000}, "[05] (여성) 젠틀맥스pro+ 세미브라질리언 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (여성) 젠틀맥스pro+ 비키니제모 5회": {"sessions": 5, "total": 330000, "per_session": 66000}, "[05] (여성) 젠틀맥스pro+ 등전체제모 5회": {"sessions": 5, "total": 770000, "per_session": 154000}, "[05] (여성) 젠틀맥스pro+ 종아리 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (여성) 젠틀맥스pro+ 팔상/팔하 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (여성) 젠틀맥스pro+ 손등/손가락 5회": {"sessions": 5, "total": 165000, "per_session": 33000}, "[05] (여성) 젠틀맥스pro+ 손등+손가락 5회": {"sessions": 5, "total": 198000, "per_session": 39600}, "[01] (여성) 젠틀맥스pro+ 인중제모 1회": {"sessions": 1, "total": 20900, "per_session": 20900}, "[01] (여성) 젠틀맥스pro+ 겨드랑이 1회": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (여성) 젠틀맥스pro+ 종아리 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (여성) 젠틀맥스pro+ 얼굴전체 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (여성) 젠틀맥스pro+ 눈썹제모 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (여성) 젠틀맥스pro+ 가슴제모 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (여성) 젠틀맥스pro+ 유륜제모 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (여성) 젠틀맥스pro+ 배제모 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (여성) 젠틀맥스pro+ 배랫나루 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (여성) 젠틀맥스pro+뒷목 제모 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (여성) 젠틀맥스pro+헤어라인 1회": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] (여성) 젠틀맥스pro+브라질리언(항문포함) 1회": {"sessions": 1, "total": 242000, "per_session": 242000}, "[01] (여성) 젠틀맥스pro+세미브라질리언 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (여성) 젠틀맥스pro+비키니제모 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (여성) 젠틀맥스pro+등전체제모 1회": {"sessions": 1, "total": 198000, "per_session": 198000}, "[01] (여성) 젠틀맥스pro+허벅지 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (여성) 젠틀맥스pro+ 팔상/팔하 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (여성) 젠틀맥스pro+ 손등/손가락 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (여성) 젠틀맥스pro+ 손등+손가락 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (남성) 젠틀맥스pro+ 쉐이빙 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (남성) 젠틀맥스pro+코밑+앞턱 1회": {"sessions": 1, "total": 99000, "per_session": 99000}, "[01] (남성) 젠틀맥스pro+ 겨드랑이 1회": {"sessions": 1, "total": 53900, "per_session": 53900}, "[01] (남성) 젠틀맥스pro+ 얼굴전체 1회": {"sessions": 1, "total": 330000, "per_session": 330000}, "[01] (남성) 젠틀맥스pro+ 가슴제모 (유륜포함) 1회": {"sessions": 1, "total": 198000, "per_session": 198000}, "[01] (남성) 젠틀맥스pro+ 유륜제모 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (남성) 젠틀맥스pro+ 배제모 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (남성) 젠틀맥스pro+ 배랫나루 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (남성) 젠틀맥스pro+뒷목/앞목 제모 1회": {"sessions": 1, "total": 132000, "per_session": 132000}, "[01] (남성) 젠틀맥스pro+헤어라인 1회": {"sessions": 1, "total": 132000, "per_session": 132000}, "[01] (남성) 젠틀맥스pro+브라질리언 1회": {"sessions": 1, "total": 319000, "per_session": 319000}, "[01] (남성) 젠틀맥스pro+등전체제모 1회": {"sessions": 1, "total": 330000, "per_session": 330000}, "[01] (남성) 젠틀맥스pro+허벅지 1회": {"sessions": 1, "total": 330000, "per_session": 330000}, "[01] (남성) 젠틀맥스pro+종아리 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (남성) 젠틀맥스pro+ 팔상/팔하 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (남성) 젠틀맥스pro+ 손등/손가락or 발등/발가락 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (남성) 젠틀맥스pro+ 손등+손가락or발등+발가락 1회": {"sessions": 1, "total": 99000, "per_session": 99000}, "[05] (여성) 겨드랑이 5회": {"sessions": 5, "total": 44000, "per_session": 8800}, "[05] (여성) 코밑제모 5회": {"sessions": 5, "total": 20900, "per_session": 4180}, "[05] (여성) 겨+코 5회": {"sessions": 5, "total": 27500, "per_session": 5500}, "[05] (여성) 팔상완 5회": {"sessions": 5, "total": 352000, "per_session": 70400}, "[05] (여성) 팔하완 5회": {"sessions": 5, "total": 352000, "per_session": 70400}, "[05] (여성) 종아리 5회": {"sessions": 5, "total": 352000, "per_session": 70400}, "[05] (여성) 허벅지 5회": {"sessions": 5, "total": 649000, "per_session": 129800}, "[05] (여성) 이마라인 5회": {"sessions": 5, "total": 165000, "per_session": 33000}, "[05] (여성) 배랫나루(소) 5회": {"sessions": 5, "total": 110000, "per_session": 22000}, "[05] (여성) 배렛나루 5회": {"sessions": 5, "total": 220000, "per_session": 44000}, "[05] (여성) 겨+코+종 5회": {"sessions": 5, "total": 203500, "per_session": 40700}, "[05] (여성) 비키니 5회": {"sessions": 5, "total": 275000, "per_session": 55000}, "[05] (여성) 앞턱 5회": {"sessions": 5, "total": 55000, "per_session": 11000}, "[05] (여성) 손등/손가락 5회": {"sessions": 5, "total": 110000, "per_session": 22000}, "[05] (여성) 손등+손가락 5회": {"sessions": 5, "total": 165000, "per_session": 33000}, "[05] (여성) 발등/발가락 5회": {"sessions": 5, "total": 77000, "per_session": 15400}, "[05] (여성) 발등+발가락 5회": {"sessions": 5, "total": 99000, "per_session": 19800}, "[05] (여성) 코밑+앞턱 5회": {"sessions": 5, "total": 97900, "per_session": 19580}, "[05] (여성) 쉐이빙라인 5회 + 진정 2회": {"sessions": 5, "total": 218900, "per_session": 43780}, "[05] (여성) 배렛나루(소) 5회": {"sessions": 5, "total": 220000, "per_session": 44000}, "[05] (여성) 기타소부위 5회": {"sessions": 5, "total": 110000, "per_session": 22000}, "[05] (여성) 기타중부위 5회": {"sessions": 5, "total": 165000, "per_session": 33000}, "[05] (여성) 기타대부위 5회": {"sessions": 5, "total": 660000, "per_session": 132000}, "[01] (여성)겨드랑이 1회": {"sessions": 1, "total": 8800, "per_session": 8800}, "[01] (여성)코밑 1회": {"sessions": 1, "total": 8800, "per_session": 8800}, "[01] (여성)앞턱제모 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] (여성)팔상완/팔하완 1회": {"sessions": 1, "total": 48400, "per_session": 48400}, "[01] (여성)종아리 1회": {"sessions": 1, "total": 59400, "per_session": 59400}, "[01] (여성)허벅지 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (여성)이마라인 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (여성)구렛나루 1회": {"sessions": 1, "total": 27500, "per_session": 27500}, "[01] (여성)얼굴전체 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (여성)배렛나루 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (여성)배제모 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (여성)세미비키니 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (여성)비키니라인 1회": {"sessions": 1, "total": 71500, "per_session": 71500}, "[01] (여성)세미브라질리언 1회": {"sessions": 1, "total": 192500, "per_session": 192500}, "[01] (여성)브라질리언 1회": {"sessions": 1, "total": 275000, "per_session": 275000}, "[01] (여성)손등 or 손가락 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] (여성)발등 or 발가락 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] (여성)손등+손가락 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (여성)발등+발가락 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (남성)겨드랑이 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] (남성)코밑 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] (남성)구렛나루 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (남성)앞턱제모 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] (남성)코밑+앞턱 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (남성)남성쉐이빙라인 1회": {"sessions": 1, "total": 119900, "per_session": 119900}, "[01] (남성)팔상완/팔하완 1회": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] (남성)종아리 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] (남성)허벅지 1회": {"sessions": 1, "total": 137500, "per_session": 137500}, "[01] (남성)손가락 or 손등 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (남성)발가락 or 발등 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (남성)손가락+손등 1회": {"sessions": 1, "total": 27500, "per_session": 27500}, "[01] (남성)발가락+발등 1회": {"sessions": 1, "total": 27500, "per_session": 27500}, "[01] (남성)배렛나루 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[05] (여성) 코밑 5회": {"sessions": 5, "total": 44000, "per_session": 8800}, "[05] (여성) 겨드랑이+코밑 5회": {"sessions": 5, "total": 66000, "per_session": 13200}, "[05] (여성) 겨드랑이+코밑+종아리 5회": {"sessions": 5, "total": 407000, "per_session": 81400}, "[05] (여성) 항문 5회": {"sessions": 5, "total": 209000, "per_session": 41800}, "[05] (여성) 세미비키니 5회": {"sessions": 5, "total": 352000, "per_session": 70400}, "[05] (여성) 비키니제모 5회": {"sessions": 5, "total": 319000, "per_session": 63800}, "[05] (여성) 브라질리언 5회": {"sessions": 5, "total": 429000, "per_session": 85800}, "[05] (여성) 헤어라인 5회": {"sessions": 5, "total": 385000, "per_session": 77000}, "[05] (여성) 헤어라인 부분 5회": {"sessions": 5, "total": 165000, "per_session": 33000}, "[05] (여성) 배렛나루(대) 5회": {"sessions": 5, "total": 330000, "per_session": 66000}, "[05] (여성) 얼굴전체 5회": {"sessions": 5, "total": 660000, "per_session": 132000}, "[05] (남성) 겨드랑이 5회": {"sessions": 5, "total": 77000, "per_session": 15400}, "[05] (남성) 코밑+앞턱 5회": {"sessions": 5, "total": 220000, "per_session": 44000}, "[05] (남성) 쉐이빙라인 5회": {"sessions": 5, "total": 385000, "per_session": 77000}, "[05] (남성) 종아리 5회": {"sessions": 5, "total": 429000, "per_session": 85800}, "[05] (남성) 팔하완 5회": {"sessions": 5, "total": 429000, "per_session": 85800}, "[05] (남성) 팔상완 5회": {"sessions": 5, "total": 429000, "per_session": 85800}, "[05] (남성) 허벅지 5회": {"sessions": 5, "total": 539000, "per_session": 107800}, "[10] (남성) 쉐이빙라인 1년패키지 10회": {"sessions": 10, "total": 550000, "per_session": 55000}, "[05] (남성) 브라질리언 5회": {"sessions": 5, "total": 1089000, "per_session": 217800}, "[05] (남성) 손등/손가락 5회": {"sessions": 5, "total": 143000, "per_session": 28600}, "[05] (남성) 손등+손가락 5회": {"sessions": 5, "total": 187000, "per_session": 37400}, "[05] (남성) 발등/발가락 5회": {"sessions": 5, "total": 99000, "per_session": 19800}, "[05] (남성) 발등+발가락 5회": {"sessions": 5, "total": 143000, "per_session": 28600}, "[05] (남성) 헤어라인 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (남성) 배렛나루(소) 5회": {"sessions": 5, "total": 330000, "per_session": 66000}, "[05] (남성) 배렛나루(대) 5회": {"sessions": 5, "total": 440000, "per_session": 88000}, "[05] (남성) 얼굴전체 5회": {"sessions": 5, "total": 880000, "per_session": 176000}, "[05] (남성) 기타대부위 5회": {"sessions": 5, "total": 880000, "per_session": 176000}, "[05] (남성) 기타소부위 5회": {"sessions": 5, "total": 385000, "per_session": 77000}, "[05] (남성) 기타중부위 5회": {"sessions": 5, "total": 495000, "per_session": 99000}, "[01] (여성) 클라리티 겨드랑이 1회": {"sessions": 1, "total": 11000, "per_session": 11000}, "[01] (여성) 클라리티 코밑 1회": {"sessions": 1, "total": 11000, "per_session": 11000}, "[01] (여성) 클라리티 미간 1회": {"sessions": 1, "total": 11000, "per_session": 11000}, "[01] (여성) 클라리티 눈썹산 1회": {"sessions": 1, "total": 11000, "per_session": 11000}, "[01] (여성) 클라리티 눈썹 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (여성) 클라리티 종아리 1회": {"sessions": 1, "total": 82500, "per_session": 82500}, "[01] (여성) 클라리티 팔하완 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (여성) 클라리티 팔상완 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] (여성) 클라리티 허벅지 1회": {"sessions": 1, "total": 104500, "per_session": 104500}, "[01] (여성) 클라리티 사타구니 1회": {"sessions": 1, "total": 71500, "per_session": 71500}, "[01] (여성) 클라리티 회음부 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (여성) 클라리티 항문 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (여성) 클라리티 세미비키니 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (여성) 클라리티 비키니 1회": {"sessions": 1, "total": 82500, "per_session": 82500}, "[01] (여성) 클라리티 세미브라질리언 1회": {"sessions": 1, "total": 99000, "per_session": 99000}, "[01] (여성) 클라리티 브라질리언 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (여성) 클라리티 손등/손가락 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (여성) 클라리티 손등+손가락 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (여성) 클라리티 발등/발가락 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (여성) 클라리티 발등+발가락 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (여성) 클라리티 이마 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (여성) 클라리티 헤어라인 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (여성) 클라리티 뒷목 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (여성) 클라리티 유두 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (여성) 클라리티 얼굴전체 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (남성) 클라리티 겨드랑이 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] (남성) 클라리티 코밑 1회": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] (남성) 클라리티 앞턱 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (남성) 클라리티 코밑+앞턱 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (남성) 클라리티 구렛나루 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (남성) 클라리티 목 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (남성) 클라리티 볼 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (남성) 클라리티 턱라인 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (남성) 클라리티 쉐이빙라인 1회": {"sessions": 1, "total": 143000, "per_session": 143000}, "[01] (남성) 클라리티 눈썹산 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] (남성) 클라리티 눈썹 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (남성) 클라리티 눈두덩이 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (남성) 클라리티 종아리 1회": {"sessions": 1, "total": 104500, "per_session": 104500}, "[01] (남성) 클라리티 팔하완 1회": {"sessions": 1, "total": 99000, "per_session": 99000}, "[01] (남성) 클라리티 팔상완 1회": {"sessions": 1, "total": 99000, "per_session": 99000}, "[01] (남성) 클라리티 허벅지 1회": {"sessions": 1, "total": 132000, "per_session": 132000}, "[01] (남성) 클라리티 브라질리언 1회": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (남성) 클라리티 손등/손가락 1회": {"sessions": 1, "total": 27500, "per_session": 27500}, "[01] (남성) 클라리티 손등+손가락 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (남성) 클라리티 발등/발가락 1회": {"sessions": 1, "total": 33000, "per_session": 33000}, "[01] (남성) 클라리티 발등+발가락 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (남성) 클라리티 가슴제모 1회": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] (남성) 클라리티 배렛나루(소) 1회": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] (남성) 클라리티 배렛나루(대) 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (남성) 클라리티 배전체 1회": {"sessions": 1, "total": 99000, "per_session": 99000}, "[01] (남성) 클라리티 등전체 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (남성) 클라리티 이마(헤어라인제외) 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] (남성) 클라리티 헤어라인 1회": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (남성) 클라리티 뒷목헤어라인 1회": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] (남성) 클라리티 뒷목전체 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] (남성) 클라리티 유륜 1회": {"sessions": 1, "total": 44000, "per_session": 44000}, "[01] (남성) 클라리티 얼굴전체 1회": {"sessions": 1, "total": 275000, "per_session": 275000}, "[01] 파워윤곽 12cc 1회": {"sessions": 1, "total": 53900, "per_session": 53900}, "[03] 파워윤곽 12cc 3회": {"sessions": 3, "total": 129360, "per_session": 43120}, "[04] 파워윤곽 12cc 3+1회": {"sessions": 4, "total": 129360, "per_session": 32340}, "[01] 비쥬컷주사 500cc 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[03] 비쥬컷주사 500cc 3회": {"sessions": 3, "total": 348480, "per_session": 116160}, "[04] 비쥬컷주사 500cc 3+1회": {"sessions": 4, "total": 348480, "per_session": 87120}, "[01] 비쥬핏주사 24cc 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[03] 비쥬핏주사 24cc 3회": {"sessions": 3, "total": 198000, "per_session": 66000}, "[04] 비쥬핏주사 24cc 3+1회": {"sessions": 4, "total": 198000, "per_session": 49500}, "[03] 릴리PN + 릴리M 3회 패키지": {"sessions": 3, "total": 869000, "per_session": 289660}, "[01] 릴리물광주사 5cc + 크라이오셀 1회": {"sessions": 1, "total": 217800, "per_session": 217800}, "[03] 릴리물광주사 5cc + 크라이오셀 3회": {"sessions": 3, "total": 605000, "per_session": 201660}, "[05] 백옥 + 신데 + 비타민주사 5회": {"sessions": 5, "total": 242550, "per_session": 48510}, "[10] 백옥 + 신데 + 비타민주사 10회": {"sessions": 10, "total": 431200, "per_session": 43120}, "[02] 스컬트라 2회": {"sessions": 2, "total": 1210000, "per_session": 605000}, "[03] 스컬트라 3회": {"sessions": 3, "total": 1760000, "per_session": 586660}, "[03] 리바이브 1cc 3회": {"sessions": 3, "total": 1089000, "per_session": 363000}, "[01] (첫방문) 국산 주름보톡스": {"sessions": 1, "total": 8690, "per_session": 8690}, "[01] (첫방문) 국산 사각턱보톡스": {"sessions": 1, "total": 10890, "per_session": 10890}, "[01] (첫방문) 아쿠아필 1회": {"sessions": 1, "total": 6490, "per_session": 6490}, "[01] (첫방문) 피코토닝 1회": {"sessions": 1, "total": 10890, "per_session": 10890}, "[01] (첫방문) 피코슈어토닝 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] (첫방문) 클라리티 제네시스 1회": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (첫방문) 인모드fx 얼굴전체 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] (첫방문) 슈링크유니버스 300샷": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (첫방문) 파워V윤곽주사 6cc": {"sessions": 1, "total": 10890, "per_session": 10890}, "[01] (첫방문) 파워V윤곽주사 12cc": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (첫방문) 쏙빼주사 12cc": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] (첫방문) 쥬베룩 1cc": {"sessions": 1, "total": 53900, "per_session": 53900}, "[01] (첫방문) 리쥬란힐러 2cc+재생레이저": {"sessions": 1, "total": 193600, "per_session": 193600}, "[01] (1회체험) 레이저토닝 1회": {"sessions": 1, "total": 10890, "per_session": 10890}, "[01] (1회체험) 피코코닝 1회": {"sessions": 1, "total": 20900, "per_session": 20900}, "[01] (1회체험) 피코토닝+비타민 1회": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (1회체험) 피코토닝+LDM 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] (1회체험) 올인원 피코토닝 1회": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (1회체험) 피코슈어토닝 1회": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (1회체험) 피코슈어토닝+비타민 1회": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] (1회체험) 피코슈어+제네시스 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (1회체험) 코밑+앞턱 (남성)": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (1회체험) 쉐이빙라인 (남성)": {"sessions": 1, "total": 75900, "per_session": 75900}, "[01] (1회체험) 겨드랑이 (여성)": {"sessions": 1, "total": 20900, "per_session": 20900}, "[01] (1회체험) 겨드랑이 (남성)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (1회체험) 이브시너지6분": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (1회체험) LDM물방울리프팅": {"sessions": 1, "total": 27500, "per_session": 27500}, "[01] (1회체험) 라라필 1회": {"sessions": 1, "total": 53900, "per_session": 53900}, "[01] (국산) 사각턱보톡스 50u": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (국산) 주름보톡스 1부위": {"sessions": 1, "total": 20900, "per_session": 20900}, "[01] (국산) 입꼬리보톡스": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] (국산) 스킨보톡스 1cc": {"sessions": 1, "total": 36300, "per_session": 36300}, "[01] (국산) 스킨보톡스 3cc": {"sessions": 1, "total": 75900, "per_session": 75900}, "[01] (국산) 스킨보톡스 4cc": {"sessions": 1, "total": 112200, "per_session": 112200}, "[01] (국산) 측두근/앞광대 보톡스 50u": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (국산) 침샘보톡스50u": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (국산) 종아리보톡스 50u": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (국산) 종아리보톡스 100u": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (국산) 종아리보톡스 200u": {"sessions": 1, "total": 119900, "per_session": 119900}, "[01] (국산) 승모근보톡스 50u": {"sessions": 1, "total": 53900, "per_session": 53900}, "[01] (국산) 승모근보톡스 100u": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] (국산) 겨드랑이 다한증 50u": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] (국산) 겨드랑이 다한증 100u": {"sessions": 1, "total": 143000, "per_session": 143000}, "[01] (국산) 손/발 다한증 50u": {"sessions": 1, "total": 159500, "per_session": 159500}, "[01] (국프) 사각턱보톡스 50u": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (국프) 사각턱보톡스 75u": {"sessions": 1, "total": 97350, "per_session": 97350}, "[01] (국프) 주름보톡스 1부위": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] (국프) 주름보톡스 3부위": {"sessions": 3, "total": 99000, "per_session": 33000}, "[01] (국프) 주름보톡스 4부위": {"sessions": 4, "total": 110000, "per_session": 27500}, "[01] (국프) 입꼬리보톡스": {"sessions": 1, "total": 66000, "per_session": 66000}, "[01] (국프) 스킨보톡스 1cc": {"sessions": 1, "total": 48400, "per_session": 48400}, "[01] (국프) 스킨보톡스 3cc": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (국프) 측두근/앞광대 보톡스 50u": {"sessions": 1, "total": 132000, "per_session": 132000}, "[01] (국프) 침샘보톡스 50u": {"sessions": 1, "total": 132000, "per_session": 132000}, "[01] (국프) 종아리보톡스 50u": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] (국프) 종아리보톡스 100u": {"sessions": 1, "total": 132000, "per_session": 132000}, "[01] (국프) 종아리보톡스 200u": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (국프) 승모근보톡스 50u": {"sessions": 1, "total": 99000, "per_session": 99000}, "[01] (국프) 승모근보톡스 100u": {"sessions": 1, "total": 154000, "per_session": 154000}, "[01] (국프) 겨드랑이 다한증 50u": {"sessions": 1, "total": 121000, "per_session": 121000}, "[01] (국프) 겨드랑이 다한증 100u": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (국프) 손/발 다한증 50u": {"sessions": 1, "total": 192500, "per_session": 192500}, "[01] (제오민) 사각턱보톡스": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] (제오민) 사각턱보톡스 75u": {"sessions": 1, "total": 130350, "per_session": 130350}, "[01] (제오민) 주름보톡스 1부위": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] (제오민) 주름보톡스 1부위 특가": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] (제오민) 주름보톡스 2부위": {"sessions": 2, "total": 93500, "per_session": 46750}, "[01] (제오민) 주름보톡스 3부위": {"sessions": 3, "total": 137500, "per_session": 45830}, "[01] (제오민) 주름보톡스 3부위 특가": {"sessions": 3, "total": 108900, "per_session": 36300}, "[01] (제오민) 입꼬리보톡스": {"sessions": 1, "total": 80300, "per_session": 80300}, "[01] (제오민) 스킨보톡스 1cc": {"sessions": 1, "total": 60500, "per_session": 60500}, "[01] (제오민) 스킨보톡스 3cc": {"sessions": 1, "total": 141900, "per_session": 141900}, "[01] (제오민) 스킨보톡스 4cc": {"sessions": 1, "total": 202400, "per_session": 202400}, "[01] (제오민) 스킨보톡스 3cc 특가": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (제오민) 측두근/앞광대 보톡스": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (제오민) 침샘보톡스": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] (제오민) 종아리보톡스 50u": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] (제오민) 종아리보톡스 100u": {"sessions": 1, "total": 173800, "per_session": 173800}, "[01] (제오민) 종아리보톡스 200u": {"sessions": 1, "total": 347600, "per_session": 347600}, "[01] (제오민) 승모근보톡스 50u": {"sessions": 1, "total": 154000, "per_session": 154000}, "[01] (제오민) 승모근보톡스 100u": {"sessions": 1, "total": 308000, "per_session": 308000}, "[01] (제오민) 겨드랑이 다한증 50u": {"sessions": 1, "total": 143000, "per_session": 143000}, "[01] (제오민) 겨드랑이 다한증 100u": {"sessions": 1, "total": 185000, "per_session": 185000}, "[01] (제오민) 손/발 다한증 50u": {"sessions": 1, "total": 214500, "per_session": 214500}, "[01] (앨러간) 사각턱보톡스 50u": {"sessions": 1, "total": 148500, "per_session": 148500}, "[01] (앨러간) 주름보톡스 1부위": {"sessions": 1, "total": 60500, "per_session": 60500}, "[01] (앨러간) 주름보톡스 1부위 특가": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] (앨러간) 주름보톡스 2부위": {"sessions": 2, "total": 115500, "per_session": 57750}, "[01] (앨러간) 주름보톡스 3부위": {"sessions": 3, "total": 165000, "per_session": 55000}, "[01] (앨러간) 입꼬리보톡스": {"sessions": 1, "total": 91300, "per_session": 91300}, "[01] (앨러간) 스킨보톡스 1cc": {"sessions": 1, "total": 82500, "per_session": 82500}, "[01] (앨러간) 스킨보톡스 3cc": {"sessions": 1, "total": 181500, "per_session": 181500}, "[01] (앨러간) 스킨보톡스 4cc": {"sessions": 1, "total": 264000, "per_session": 264000}, "[01] (앨러간) 측두근/앞광대 보톡스 50u": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (앨러간) 침샘보톡스50u": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] (앨러간) 종아리보톡스 50u": {"sessions": 1, "total": 148500, "per_session": 148500}, "[01] (앨러간) 종아리보톡스 100u": {"sessions": 1, "total": 297000, "per_session": 297000}, "[01] (앨러간) 종아리보톡스 200u": {"sessions": 1, "total": 594000, "per_session": 594000}, "[01] (앨러간) 승모근보톡스 50u": {"sessions": 1, "total": 198000, "per_session": 198000}, "[01] (앨러간) 승모근보톡스 100u": {"sessions": 1, "total": 396000, "per_session": 396000}, "[01] (앨러간) 겨드랑이 다한증 50u": {"sessions": 1, "total": 258500, "per_session": 258500}, "[01] (앨러간) 겨드랑이 다한증 100u": {"sessions": 1, "total": 517000, "per_session": 517000}, "[01] (앨러간) 손/발 다한증 50u": {"sessions": 1, "total": 258500, "per_session": 258500}, "[01] 윤곽주사 6cc 1회 특가": {"sessions": 1, "total": 10890, "per_session": 10890}, "[01] 윤곽주사 6cc 1회": {"sessions": 1, "total": 31900, "per_session": 31900}, "[03] 윤곽주사 6cc 3회": {"sessions": 3, "total": 76560, "per_session": 25520}, "[01] 파워윤곽 6cc 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] 파워윤곽 6cc 1회 특가": {"sessions": 1, "total": 10890, "per_session": 10890}, "[01] (v톡스) 턱보톡스50u (국산)+파워윤곽 6cc 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] (v톡스) 턱보톡스50u (국산)+파워윤곽 12cc 1회": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] (v톡스) 턱보톡스50U(국프)+파워윤곽 12cc 1회": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] (v톡스) 턱보톡스50u(제오민)+파워윤곽 12cc 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (국산) 필러 1cc": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] (수입) 아말리안 1cc": {"sessions": 1, "total": 275000, "per_session": 275000}, "[01] (수입) 쥬비덤 1cc": {"sessions": 1, "total": 363000, "per_session": 363000}, "[01] (수입) 벨로테로 1cc": {"sessions": 1, "total": 363000, "per_session": 363000}, "[01] (수입) 벨로테로 1cc 특가": {"sessions": 1, "total": 297000, "per_session": 297000}, "[01] (수입)레스틸렌 1cc": {"sessions": 1, "total": 385000, "per_session": 385000}, "[01] 민트실 1줄": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] 민트실 4줄": {"sessions": 1, "total": 429000, "per_session": 429000}, "[01] 민트실 8줄": {"sessions": 1, "total": 759000, "per_session": 759000}, "[01] 민트실 12줄": {"sessions": 1, "total": 979000, "per_session": 979000}, "[01] 민트실 16줄": {"sessions": 1, "total": 1199000, "per_session": 1199000}, "[01] 민트실 20줄": {"sessions": 1, "total": 1419000, "per_session": 1419000}, "[01] 잼버실 1줄": {"sessions": 1, "total": 143000, "per_session": 143000}, "[01] 잼버실 4줄": {"sessions": 1, "total": 462000, "per_session": 462000}, "[01] 잼버실 8줄": {"sessions": 1, "total": 792000, "per_session": 792000}, "[01] 잼버실 12줄": {"sessions": 1, "total": 1012000, "per_session": 1012000}, "[01] 잼버실 16줄": {"sessions": 1, "total": 1232000, "per_session": 1232000}, "[01] 울쎄라 100샷": {"sessions": 1, "total": 330000, "per_session": 330000}, "[01] 아이울쎄라 100샷": {"sessions": 1, "total": 330000, "per_session": 330000}, "[01] 아이울쎄라 300샷": {"sessions": 1, "total": 979000, "per_session": 979000}, "[01] 울쎄라 300샷": {"sessions": 1, "total": 979000, "per_session": 979000}, "[01] 울쎄라 500샷": {"sessions": 1, "total": 1639000, "per_session": 1639000}, "[01] 울쎄라 600샷": {"sessions": 1, "total": 1958000, "per_session": 1958000}, "[01] 울쎄라 300샷+온다 2만줄": {"sessions": 1, "total": 979000, "per_session": 979000}, "[01] 울쎄라 200샷+티타늄40kj": {"sessions": 1, "total": 979000, "per_session": 979000}, "[01] 울쎄라 300샷+온다 4만줄": {"sessions": 1, "total": 1089000, "per_session": 1089000}, "[01] 써마지 600샷": {"sessions": 1, "total": 2079000, "per_session": 2079000}, "[01] 써마지 300샷": {"sessions": 1, "total": 1089000, "per_session": 1089000}, "[01] 아이써마지 225샷": {"sessions": 1, "total": 1100000, "per_session": 1100000}, "[01] 아이써마지 450샷": {"sessions": 1, "total": 1980000, "per_session": 1980000}, "[01] 온다리프팅 2만줄": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] 온다리프팅 6만줄": {"sessions": 1, "total": 539000, "per_session": 539000}, "[01] 온다리프팅 8만줄": {"sessions": 1, "total": 649000, "per_session": 649000}, "[01] 온다리프팅 10만줄": {"sessions": 1, "total": 759000, "per_session": 759000}, "[01] 온다리프팅 6만줄 특가": {"sessions": 1, "total": 385000, "per_session": 385000}, "[01] 온다리프팅 6만줄+슈링크유니버스 300샷": {"sessions": 1, "total": 490000, "per_session": 490000}, "[01] 티타늄 40kj": {"sessions": 1, "total": 759000, "per_session": 759000}, "[01] 티타늄 60kj": {"sessions": 1, "total": 979000, "per_session": 979000}, "[01] 티타늄 80kj": {"sessions": 1, "total": 1089000, "per_session": 1089000}, "[01] 티타늄 40k+온다4만줄": {"sessions": 1, "total": 869000, "per_session": 869000}, "[01] 티타늄 20kj": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] 티타늄40kj+셀르디엠 1회": {"sessions": 1, "total": 890000, "per_session": 890000}, "[01] 인모드fx 부분": {"sessions": 1, "total": 53900, "per_session": 53900}, "[01] 인모드fx 얼굴전체": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 인모드포머": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] 인모드포머 특가": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] 인모드fx얼굴전체+포머": {"sessions": 1, "total": 218900, "per_session": 218900}, "[01] 인모드fx 부분3회 특가": {"sessions": 3, "total": 110000, "per_session": 36660}, "[01] 브이로300샷+더블리프팅3,000샷 1회": {"sessions": 1, "total": 319000, "per_session": 319000}, "[01] 브이로500샷+더블리프팅5,000샷 1회": {"sessions": 1, "total": 539000, "per_session": 539000}, "[01] 슈링크유니버스 300샷": {"sessions": 1, "total": 97900, "per_session": 97900}, "[01] 슈링크유니버스 600샷": {"sessions": 1, "total": 195800, "per_session": 195800}, "[01] 슈링크 300샷": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] 슈링크300샷+인모드fx얼굴전체": {"sessions": 1, "total": 162800, "per_session": 162800}, "[01] 슈링크유니버스 400샷 특가": {"sessions": 1, "total": 110000, "per_session": 110000}, "[01] 슈링크유니버스 600샷 특가": {"sessions": 1, "total": 176000, "per_session": 176000}, "[01] 올리지오 300샷": {"sessions": 1, "total": 445500, "per_session": 445500}, "[01] 올리지오 600샷": {"sessions": 1, "total": 869000, "per_session": 869000}, "[01] 올리지오 900샷": {"sessions": 1, "total": 1210000, "per_session": 1210000}, "[01] 아이올리지오 100샷": {"sessions": 1, "total": 209000, "per_session": 209000}, "[01] 아이올리지오 200샷": {"sessions": 1, "total": 385000, "per_session": 385000}, "[01] 리쥬란힐러 2cc": {"sessions": 1, "total": 242000, "per_session": 242000}, "[01] 리쥬란힐러 2cc 3회+크라이오셀": {"sessions": 3, "total": 649000, "per_session": 216330}, "[01] 리쥬란힐러2cc+아이리쥬란1cc+크라이오셀": {"sessions": 1, "total": 319000, "per_session": 319000}, "[01] 리쥬란힐러2cc+리쥬란HB 1cc+크라이오셀": {"sessions": 1, "total": 429000, "per_session": 429000}, "[03] 리쥬란힐러2cc+아이리쥬란 1cc +크라이오셀 3회": {"sessions": 3, "total": 869000, "per_session": 289660}, "[03] 리쥬란힐러2cc +리쥬란HB 1cc+크라이오셀 3회": {"sessions": 3, "total": 1155000, "per_session": 385000}, "[01] 아이리쥬란 1cc": {"sessions": 1, "total": 198000, "per_session": 198000}, "[01] 아이리쥬란 1cc 특가": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 아이리쥬란 1cc 3회+크라이오셀": {"sessions": 3, "total": 539000, "per_session": 179660}, "[01] 리쥬란HB 1cc": {"sessions": 1, "total": 275000, "per_session": 275000}, "[01] 리쥬란HB 1cc 3회+크라이오셀": {"sessions": 3, "total": 742500, "per_session": 247500}, "[01] 리쥬란HB 1cc 특가": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 리쥬란HB 2cc+크라이오셀": {"sessions": 1, "total": 429000, "per_session": 429000}, "[01] 레디어스 1회": {"sessions": 1, "total": 869000, "per_session": 869000}, "[01] 쥬베룩 1cc": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 쥬베룩 4cc": {"sessions": 1, "total": 319000, "per_session": 319000}, "[01] 쥬베룩 1병": {"sessions": 1, "total": 649000, "per_session": 649000}, "[01] 쥬베룩 1cc 추가": {"sessions": 1, "total": 86900, "per_session": 86900}, "[01] 스컬트라 1병": {"sessions": 1, "total": 759000, "per_session": 759000}, "[01] 스컬트라 2병": {"sessions": 1, "total": 1210000, "per_session": 1210000}, "[01] 스컬트라 3병": {"sessions": 1, "total": 1760000, "per_session": 1760000}, "[01] 엘라비에리투오 1syr 1회": {"sessions": 1, "total": 660000, "per_session": 660000}, "[03] 엘라비에리투오 1syr 3회": {"sessions": 3, "total": 1749000, "per_session": 583000}, "[01] 셀르디엠 1syr": {"sessions": 1, "total": 660000, "per_session": 660000}, "[03] 셀르디엠 1syr 3회": {"sessions": 3, "total": 1749000, "per_session": 583000}, "[01] 셀르디엠 1syr+스킨보톡스 2cc": {"sessions": 1, "total": 649000, "per_session": 649000}, "[01] 벨로테로 리바이브 1syr 1회": {"sessions": 1, "total": 440000, "per_session": 440000}, "[03] 벨로테로 리바이브 1syr 3회": {"sessions": 3, "total": 1089000, "per_session": 363000}, "[01] 벨로테로 리바이브 1syr+리쥬란힐러 2cc": {"sessions": 1, "total": 539000, "per_session": 539000}, "[01] 릴리물광 2cc+크라이오셀": {"sessions": 1, "total": 108900, "per_session": 108900}, "[03] 릴리물광 5cc+크라이오셀 3회": {"sessions": 3, "total": 605000, "per_session": 201660}, "[01] 릴리PN 2cc": {"sessions": 1, "total": 165000, "per_session": 165000}, "[01] 릴리PN 2cc+릴리M 2cc +크라이오셀": {"sessions": 1, "total": 319000, "per_session": 319000}, "[03] 릴리PN 2cc+릴리M 2cc+크라이오셀 3회": {"sessions": 3, "total": 869000, "per_session": 289660}, "[01] PDRN포텐자 1회": {"sessions": 1, "total": 385000, "per_session": 385000}, "[01] 쥬베룩포텐자 1회": {"sessions": 1, "total": 495000, "per_session": 495000}, "[01] 펌핑팁 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] 피코토닝 1회": {"sessions": 1, "total": 75900, "per_session": 75900}, "[01] 피코+비타민 1회": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] 올인원피코": {"sessions": 1, "total": 154000, "per_session": 154000}, "[01] 겨드랑이피코토닝 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[10] 겨드랑이피코토닝 10회": {"sessions": 10, "total": 319000, "per_session": 31900}, "[05] 겨드랑이제모+겨드랑이피코 5회": {"sessions": 5, "total": 159500, "per_session": 31900}, "[10] 겨드랑이제모+겨드랑이피코 10회": {"sessions": 10, "total": 275000, "per_session": 27500}, "[03] 피코토닝 3회 특가": {"sessions": 3, "total": 110000, "per_session": 36660}, "[01] 레이저토닝 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] 겨드랑이토닝 1회": {"sessions": 1, "total": 31900, "per_session": 31900}, "[05] 겨드랑이제모+겨드랑이토닝 5회": {"sessions": 5, "total": 108900, "per_session": 21780}, "[10] 겨드랑이제모+겨드랑이토닝 10회": {"sessions": 10, "total": 163900, "per_session": 16390}, "[10] 레이저토닝 10회": {"sessions": 10, "total": 163900, "per_session": 16390}, "[10] 레이저토닝+비타민 10회": {"sessions": 10, "total": 319000, "per_session": 31900}, "[10] 겨드랑이토닝 10회": {"sessions": 10, "total": 132000, "per_session": 13200}, "[01] 프락셀 코부분 1회": {"sessions": 1, "total": 53900, "per_session": 53900}, "[01] 프락셀 1회": {"sessions": 1, "total": 75900, "per_session": 75900}, "[01] 피코프락셀 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 피코슈어프락셀 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "[03] 피코프락셀 3회": {"sessions": 3, "total": 326700, "per_session": 108900}, "[03] 피코슈어프락셀 3회": {"sessions": 3, "total": 440000, "per_session": 146660}, "[01] 연어프락셀+크라이오셀 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 셀아크네 1회": {"sessions": 1, "total": 64900, "per_session": 64900}, "[05] 여드름타파 +크라이오셀 5회": {"sessions": 5, "total": 539000, "per_session": 107800}, "[01] 여드름 4단계 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[01] 혈관반점 1회": {"sessions": 1, "total": 16500, "per_session": 16500}, "[01] 클라리티 색소 명함크기": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] 클라리티 색소/홍조/재생": {"sessions": 1, "total": 165000, "per_session": 165000}, "[05] 클라리티 5회": {"sessions": 5, "total": 495000, "per_session": 99000}, "[10] 클라리티 10회": {"sessions": 10, "total": 869000, "per_session": 86900}, "[01] 클라리티 2가지파장": {"sessions": 1, "total": 220000, "per_session": 220000}, "[01] 클라리티 3가지파장": {"sessions": 1, "total": 330000, "per_session": 330000}, "[01] 아쿠아필 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] 스켈링 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] 수분초음파 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] 비타민관리 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] 크라이오셀 1회": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] 산소필 1회": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] 생크림필 1회": {"sessions": 1, "total": 64900, "per_session": 64900}, "[01] 생크림필 스페셜 1회": {"sessions": 1, "total": 75900, "per_session": 75900}, "[03] LDM 3회 특가": {"sessions": 3, "total": 108900, "per_session": 36300}, "[01] LDM 1회": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] 이브시너지 1회": {"sessions": 1, "total": 88000, "per_session": 88000}, "[01] 라라필 1회": {"sessions": 1, "total": 75900, "per_session": 75900}, "[01] 라라필 1회 특가": {"sessions": 1, "total": 42900, "per_session": 42900}, "[03] 라라필 3회 특가": {"sessions": 3, "total": 108900, "per_session": 36300}, "[01] 여드름압출 1회": {"sessions": 1, "total": 55000, "per_session": 55000}, "[01] 여드름스켈링 1회": {"sessions": 1, "total": 60500, "per_session": 60500}, "[01] 여드름스켈링+크라이오셀 1회": {"sessions": 1, "total": 82500, "per_session": 82500}, "[05] 여드름스켈링 5회": {"sessions": 5, "total": 242000, "per_session": 48400}, "[05] 여드름스켈링+크라이오셀 5회": {"sessions": 5, "total": 330000, "per_session": 66000}, "[01] 약처방 1주": {"sessions": 1, "total": 10000, "per_session": 10000}, "[01] 피부관리서비스": {"sessions": 1, "total": 0, "per_session": 0}, "[01] 앰플추가": {"sessions": 1, "total": 22000, "per_session": 22000}, "[01] 비타민관리 추가 1회": {"sessions": 1, "total": 11000, "per_session": 11000}, "[10] 비타민관리 추가 10회": {"sessions": 10, "total": 110000, "per_session": 11000}, "[01] 재생레이저 1회": {"sessions": 1, "total": 11000, "per_session": 11000}, "[01] 오투덤관리 1회": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] 프리미엄오투덤 1호": {"sessions": 1, "total": 77000, "per_session": 77000}, "[01] 백옥/신데렐라 주사 1회": {"sessions": 1, "total": 38500, "per_session": 38500}, "[01] 비타민주사": {"sessions": 1, "total": 20900, "per_session": 20900}, "[01] 기미주사 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[03] 기미주사 3회": {"sessions": 3, "total": 264000, "per_session": 88000}, "[01] 백옥+피코 1회": {"sessions": 1, "total": 42900, "per_session": 42900}, "[01] 생크림벚꽃관리(스켈링+생크림트리트먼트+수분초음파)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 아우라화이트닝 (화이트필+비타민관리)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 수분탱탱관리(화이트필+수분초음파+수분앰플)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 아이스아쿠아필 (아쿠아필+크라이오셀)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 아이스화이트필(화이트필+크라이오셀)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 모공쏙쏙 (아쿠아필+비타민관리)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 물광충전 (화이트필+수분초음파)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 아이스리프팅 (스켈링+크라이오셀)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 아이스산소필 (산소필+크라이오셀)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 워너비모공케어(아쿠아필+수분초음파)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 가심비종결(아쿠아필+크라이오셀)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 환절기수분탱탱(생크림트리트먼트+수분초음파)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 빛나는광채피부(스켈링+비타민관리)": {"sessions": 1, "total": 31900, "per_session": 31900}, "[01] 비쥬컷 1회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[04] 비쥬컷 4회": {"sessions": 4, "total": 348480, "per_session": 87120}, "[01] 바디온다 10만줄+비쥬핏 1회": {"sessions": 1, "total": 759000, "per_session": 759000}, "[01] 비쥬핏 1회": {"sessions": 1, "total": 110000, "per_session": 110000}, "[03] 비쥬핏 3회": {"sessions": 3, "total": 198000, "per_session": 66000}, "[04] 비쥬핏 4회": {"sessions": 4, "total": 198000, "per_session": 49500}, "[01] 울핏 500샷": {"sessions": 1, "total": 154000, "per_session": 154000}, "[01] 울핏 1000샷": {"sessions": 1, "total": 308000, "per_session": 308000}, "[01] 울핏 1000샷 특가": {"sessions": 1, "total": 209000, "per_session": 209000}, "[01] 메타보플러스 10분 1회": {"sessions": 1, "total": 49500, "per_session": 49500}, "[01] 메타보플러스 20분 1회": {"sessions": 1, "total": 82500, "per_session": 82500}, "[04] 메타보플러스 10분 4회": {"sessions": 4, "total": 110000, "per_session": 27500}, "[04] 메타보플러스 20분 4회": {"sessions": 4, "total": 220000, "per_session": 55000}, "[03] 온다리프팅 6만줄 3회": {"sessions": 3, "total": 1293600, "per_session": 431200}, "[03] 온다리프팅 8만줄 3회": {"sessions": 3, "total": 1557600, "per_session": 519200}, "[03] 온다리프팅 10만줄 3회": {"sessions": 3, "total": 1821600, "per_session": 607200}, "[03] 티타늄 40kj 3회": {"sessions": 3, "total": 1821600, "per_session": 607200}, "[03] 티타늄 60kj 3회": {"sessions": 3, "total": 2349600, "per_session": 783200}, "[03] 티타늄 80kj 3회": {"sessions": 3, "total": 2613600, "per_session": 871200}, "[03] 브이로300샷+더블리프팅3,000샷 3회": {"sessions": 3, "total": 869000, "per_session": 289660}, "[03] 브이로500샷+더블리프팅5,000샷 3회": {"sessions": 3, "total": 1529000, "per_session": 509660}, "[01] 릴리물광 5cc+크라이오셀": {"sessions": 1, "total": 217800, "per_session": 217800}, "시크릿레이저 1회": {"sessions": 1, "total": 165000, "per_session": 165000}, "시크릿 팁": {"sessions": 1, "total": 50000, "per_session": 50000}, "[4월] 립쥬란 1cc": {"sessions": 1, "total": 108900, "per_session": 108900}, "[4월] 리쥬란2cc+쥬베룩2cc": {"sessions": 1, "total": 284900, "per_session": 284900}, "[4월] 슈링크유니버스 1000샷": {"sessions": 1, "total": 209000, "per_session": 209000}, "[4월] 온다리프팅 6만줄": {"sessions": 1, "total": 429000, "per_session": 429000}, "[4월] 온다리프팅 8만줄": {"sessions": 1, "total": 539000, "per_session": 539000}, "베스트오브베스트 10+2회": {"sessions": 12, "total": 759000, "per_session": 63250}, "[12] 피코토닝 10+2회": {"sessions": 12, "total": 462000, "per_session": 38500}, "[12] 피코토닝 + 비타민 10+2회": {"sessions": 12, "total": 572000, "per_session": 47660}, "[12] 피코토닝 + LDM 10회": {"sessions": 12, "total": 682000, "per_session": 56830}, "[PKG] 이브시너지6분 3회": {"sessions": 1, "total": 108900, "per_session": 108900}, "[12] 피코토닝 + LDM 10+2회": {"sessions": 12, "total": 682000, "per_session": 56830}, "[특가] (제오민) 스킨보톡스 1cc": {"sessions": 1, "total": 31900, "per_session": 31900}, "[특가] (제오민) 주름보톡스 1부위": {"sessions": 1, "total": 31900, "per_session": 31900}, "[특가] (앨러간) 주름보톡스 1부위": {"sessions": 1, "total": 42900, "per_session": 42900}, "[특가] (국프) 주름 1부위": {"sessions": 1, "total": 20900, "per_session": 20900}, "[특가] 슈링크유니버스300샷+스킨보톡스1cc": {"sessions": 1, "total": 108900, "per_session": 108900}, "[특가]올리지오300샷+슈링크유니버스300샷": {"sessions": 1, "total": 385000, "per_session": 385000}, "[특가]벨로테로리바이브 1cc+제오민스킨 2cc": {"sessions": 1, "total": 440000, "per_session": 440000}, "[4월] 온다6만줄": {"sessions": 1, "total": 429000, "per_session": 429000}, "[02] 피부관리서비스": {"sessions": 2, "total": 0, "per_session": 0}, "[03] 피부관리서비스": {"sessions": 3, "total": 0, "per_session": 0}, "[04] 피부관리서비스": {"sessions": 4, "total": 0, "per_session": 0}, "[05] 피부관리서비스": {"sessions": 5, "total": 0, "per_session": 0}, "[06] 피부관리서비스": {"sessions": 6, "total": 0, "per_session": 0}};

// ── STATE ────────────────────────────────────────────────────────
let rows=[], selDoc='전체', sortK='time', sortA=true, fil={nomatch:false};

// ── PRICE LOOKUP ─────────────────────────────────────────────────
function findPrice(name){
  if(!name) return null;
  if(T[name]) return T[name];
  const n=s=>s.replace(/\s/g,'').toLowerCase(), q=n(name);
  for(const[k,v]of Object.entries(T)) if(n(k)===q) return v;
  for(const[k,v]of Object.entries(T)) if(name.includes(k)||k.includes(name)) return v;
  return null;
}

// ── PARSE CSV ────────────────────────────────────────────────────
function parseRows(data){
  return data
    .filter(r=>(r['진행 상태']||'')!=='진행전')
    .map(r=>{
      const item=(r['연결아이템명']||'').trim();
      const parts=(r['수행자']||'').split(',').map(s=>s.trim()).filter(s=>s&&!['없음','nan'].includes(s));
      const docP=parts.find(p=>DOCTORS.has(p))||'';
      const pi=findPrice(item);
      const staffP=parts.filter(p=>!DOCTORS.has(p)).join(', ');
      const tr=(r['시작일시']||'').toString();
      const ts=tr.includes(' ')&&tr.split(' ')[1]!=='nan'?tr.split(' ')[1]:'';
      return{
        date:r['진료일']||'',time:ts,
        patient:r['환자명']||'',patient_id:String(r['환자번호']||'').replace('.0',''),
        item_name:item,doc_perf:docP,staff_perf:staffP,price_info:pi
      };
    }).filter(Boolean);
}

// ── LANDING INTERACTIONS ─────────────────────────────────────────
let fileData=null;

function onDrag(e,over){
  e.preventDefault();
  document.getElementById('dropzone').classList.toggle('drag',over);
}
function onDrop(e){
  e.preventDefault();
  onDrag(e,false);
  const f=e.dataTransfer.files[0];
  if(f) loadFile(f);
}
function onFile(inp){
  if(inp.files[0]) loadFile(inp.files[0]);
}

function loadFile(f){
  const ext=f.name.split('.').pop().toLowerCase();
  const showInfo=(rows,label)=>{
    fileData=rows;
    document.getElementById('fileName').textContent=(ext==='csv'?'📄 ':'📊 ')+f.name;
    document.getElementById('fileCount').textContent=`${rows.length}행 인식됨 (${label})`;
    document.getElementById('fileInfo').classList.add('show');
    document.getElementById('dropzone').classList.add('ready');
    document.getElementById('analyzeBtn').classList.add('active');
    document.getElementById('analyzeBtn').textContent='분석 시작하기  →';
  };

  if(ext==='csv'){
    // PapaParse: streaming for large files, no size limit
    Papa.parse(f,{
      header:true,
      skipEmptyLines:true,
      worker:false,
      complete:r=>showInfo(r.data,'CSV')
    });
  } else if(ext==='xlsx'||ext==='xls'){
    // SheetJS: read binary, handle large Excel files
    const reader=new FileReader();
    reader.onload=e=>{
      try{
        const wb=XLSX.read(e.target.result,{type:'binary',cellDates:true,dense:false});
        // Use first sheet
        const sheetName=wb.SheetNames[0];
        const ws=wb.Sheets[sheetName];
        const jsonData=XLSX.utils.sheet_to_json(ws,{
          raw:false,         // format dates as strings
          dateNF:'yyyy-mm-dd',
          defval:'',
        });
        // Normalize column names (Excel may have different header format)
        const normalized=jsonData.map(r=>{
          const out={};
          Object.entries(r).forEach(([k,v])=>{
            out[k.trim()]=String(v||'').trim();
          });
          return out;
        });
        showInfo(normalized,`Excel · ${sheetName} 시트`);
      }catch(err){
        alert('Excel 파일을 읽는 중 오류가 발생했습니다: '+err.message);
      }
    };
    reader.readAsBinaryString(f);
  } else {
    alert('CSV 또는 Excel(.xlsx, .xls) 파일만 지원합니다.');
  }
}

function analyze(){
  if(!fileData) return;
  rows=parseRows(fileData);
  if(!rows.length){
    alert('분석 가능한 데이터가 없습니다.\n파일 형식을 확인해주세요.');
    return;
  }
  const dates=[...new Set(rows.map(r=>r.date).filter(Boolean))].sort();
  const dateLabel=dates.length>1?`${dates[0]} ~ ${dates[dates.length-1]}`:dates[0]||'날짜 없음';
  document.getElementById('topDate').textContent=dateLabel;
  document.getElementById('screen-land').style.display='none';
  document.getElementById('screen-dash').classList.add('show');
  selDoc='전체';
  buildDocs();renderStats();render();
}

function goLanding(){
  document.getElementById('screen-dash').classList.remove('show');
  document.getElementById('screen-land').style.display='flex';
  // reset so user can reload a new file
  fileData=null;
  document.getElementById('fileInfo').classList.remove('show');
  document.getElementById('dropzone').classList.remove('ready','drag');
  document.getElementById('analyzeBtn').classList.remove('active');
  document.getElementById('csvInput').value='';
}

// ── SIDEBAR ──────────────────────────────────────────────────────
function byDoc(){
  if(selDoc==='전체') return rows;
  if(selDoc==='미지정') return rows.filter(r=>!r.doc_perf);
  return rows.filter(r=>r.doc_perf===selDoc);
}
function buildDocs(){
  const active=[...new Set(rows.map(r=>r.doc_perf).filter(Boolean))];
  const hasUnknown=rows.some(r=>!r.doc_perf);
  const cnt={};
  rows.forEach(r=>{ const k=r.doc_perf||'미지정'; cnt[k]=(cnt[k]||0)+1 });
  const all=['전체',...active,...(hasUnknown?['미지정']:[])];
  document.getElementById('docList').innerHTML=all.map(d=>{
    const c=DCOL[d]||'x', n=d==='전체'?rows.length:(cnt[d]||0);
    const isUnknown=d==='미지정';
    return`<button class="docbtn${d===selDoc?' active':''}" onclick="selDoc='${d}';buildDocs();renderStats();render()">
      <span class="db-inner">
        <span class="dav av-${c}" style="${isUnknown?'background:#f0e8d0;color:#a05c12':''}">${isUnknown?'?':d[0]}</span>
        <span class="db-name" style="${isUnknown?'color:var(--amber)':''}">${d}</span>
      </span>
      <span class="dbn">${n}</span>
    </button>`;
  }).join('');
}

// ── STATS ────────────────────────────────────────────────────────
function renderStats(){
  const r=byDoc(),mt=r.filter(x=>x.price_info);
  const total=mt.reduce((s,x)=>s+x.price_info.per_session,0);
  const avg=mt.length?Math.floor(total/mt.length):0;
  document.getElementById('bdgT').textContent=r.length+'건';
  document.getElementById('bdgM').textContent='매칭 '+mt.length+'건';
  document.getElementById('stats').innerHTML=[
    ['총 진료 건',r.length,'건'],['금액 매칭',mt.length,'건'],
    ['예상 매출',fmt(total),'원'],['건당 평균',fmt(avg),'원'],
  ].map(([l,v,u])=>`<div class="stat"><div class="stat-l">${l}</div><div class="stat-v">${v}<span class="stat-u">${u}</span></div></div>`).join('');
}

// ── TABLE ────────────────────────────────────────────────────────
function render(){
  const q=document.getElementById('q').value.trim().toLowerCase();
  let list=byDoc();
  if(fil.nomatch) list=list.filter(r=>!r.price_info);
  if(q) list=list.filter(r=>[r.patient,r.item_name,r.doc_perf,r.staff_perf].some(v=>v&&v.toLowerCase().includes(q)));
  list=[...list].sort((a,b)=>{
    const va=sortK==='per_session'?(a.price_info?a.price_info.per_session:0):(a[sortK]||'');
    const vb=sortK==='per_session'?(b.price_info?b.price_info.per_session:0):(b[sortK]||'');
    return sortA?(va<vb?-1:va>vb?1:0):(va>vb?-1:va<vb?1:0);
  });
  document.getElementById('cnt').textContent=list.length+'건 표시';
  const tb=document.getElementById('tbody');
  if(!list.length){tb.innerHTML='';document.getElementById('empty').classList.remove('hidden');return}
  document.getElementById('empty').classList.add('hidden');
  tb.innerHTML=list.map(r=>{
    const p=r.price_info, isP=p&&p.sessions>1, c=DCOL[r.doc_perf]||'x';
    const noDoc=!r.doc_perf;
    let pr='<span class="price-na">⚠ 미매칭</span>';
    if(p) pr=`<div class="price-box">
      ${isP?`<span class="price-pkg-ribbon">패키지 ${p.sessions}회권</span>
      <div class="price-divide"><span class="orig">${fmt(p.total)}원</span><span>÷${p.sessions} =</span></div>`:''}
      <div class="price-main-row">
        <span class="price-num ${isP?'pkg':'single'}">${fmt(p.per_session)}</span>
        <span class="price-won">원</span>
      </div>
      <div class="price-type">${isP?'1회 단가':'단회 가격'}</div>
    </div>`;
    const docCell=noDoc
      ?`<span class="dtag" style="background:#f0e8d0;color:#a05c12;font-size:11px">수행자 미지정</span>`
      :`<span class="dtag dt-${c}">${r.doc_perf}</span>`;
    return`<tr class="${p?'':'nomatch'}${noDoc?' no-doc-row':''}">
      <td class="ct">${r.time||'—'}</td>
      <td class="cdoc">${docCell}</td>
      <td class="cpat"><div class="pnm">${r.patient}</div><div class="pid">#${r.patient_id}</div></td>
      <td class="citem"><div class="inm">${r.item_name||'—'}</div></td>
      <td class="cstaff">${r.staff_perf||'—'}</td>
      <td class="cprice">${pr}</td>
    </tr>`;
  }).join('');
}

// ── INSIGHT ──────────────────────────────────────────────────────
function renderInsight(){
  const activeDocs=[...new Set(rows.map(r=>r.doc_perf))].filter(Boolean);
  const S={};
  activeDocs.forEach(d=>{
    const dr=rows.filter(r=>r.doc_perf===d), mt=dr.filter(r=>r.price_info);
    const rev=mt.reduce((s,r)=>s+r.price_info.per_session,0);
    const avg=mt.length?Math.floor(rev/mt.length):0;
    const imap={};dr.forEach(r=>{if(!imap[r.item_name])imap[r.item_name]={n:0,p:r.price_info};imap[r.item_name].n++});
    S[d]={dr,mt,rev,avg,items:Object.entries(imap).sort((a,b)=>b[1].n-a[1].n)};
  });
  const totalRev=activeDocs.reduce((s,d)=>s+S[d].rev,0);
  const maxRev=Math.max(...activeDocs.map(d=>S[d].rev));
  const maxAvg=Math.max(...activeDocs.map(d=>S[d].avg));

  // All items
  const AI={};
  rows.forEach(r=>{if(!r.price_info)return;if(!AI[r.item_name])AI[r.item_name]={n:0,doc:r.doc_perf,p:r.price_info};AI[r.item_name].n++});
  const topItems=Object.entries(AI).sort((a,b)=>b[1].n-a[1].n).slice(0,8);
  const maxN=topItems[0]?.[1]?.n||1;

  // Donut SVG
  const R=52,CX=70,CY=70,SW=20,circ=2*Math.PI*R;
  let donutSVG='', off=0;
  activeDocs.forEach((d,i)=>{
    const pct=S[d].dr.length/rows.length, len=pct*circ;
    donutSVG+=`<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${DHEX[d]}" stroke-width="${SW}"
      stroke-dasharray="0 ${circ}" stroke-dashoffset="${-off}">
      <animate attributeName="stroke-dasharray" from="0 ${circ}" to="${len} ${circ-len}"
        dur=".8s" begin="${.1+i*.15}s" fill="freeze" calcMode="spline" keySplines="0.16 1 0.3 1"/>
    </circle>`;
    off+=len;
  });

  document.getElementById('insWrap').innerHTML=`
    <!-- ROW 1: doctor cards -->
    <div class="ins-row cols${Math.min(activeDocs.length,3)}">
      ${activeDocs.map((d,i)=>{
        const s=S[d], c=DCOL[d]||'x', pct=totalRev?Math.round(s.rev/totalRev*100):0;
        return`<div class="icard c-${c} reveal" style="animation-delay:${i*.1}s">
          <div class="icard-head">
            <span class="dtag dt-${c}">${d}</span>
            <span class="icard-sub">${s.dr.length}건</span>
          </div>
          <div class="doc-ov-metrics">
            <div class="ovm">
              <div class="ovm-l">예상 매출</div>
              <div class="ovm-v" style="color:${DHEX[d]}" data-target="${s.rev}" data-suf="원">0원</div>
            </div>
            <div class="ovm">
              <div class="ovm-l">건당 평균</div>
              <div class="ovm-v" style="color:${DHEX[d]}" data-target="${s.avg}" data-suf="원">0원</div>
            </div>
            <div class="ovm">
              <div class="ovm-l">매출 비중</div>
              <div class="ovm-v" style="color:${DHEX[d]}" data-target="${pct}" data-suf="%">0%</div>
            </div>
            <div class="ovm">
              <div class="ovm-l">미매칭</div>
              <div class="ovm-v" style="color:${DHEX[d]}">${s.dr.length-s.mt.length}건</div>
            </div>
          </div>
          <table class="mini-tbl">
            <thead><tr><th>시술명</th><th class="mn">건</th><th style="text-align:right">1회 금액</th></tr></thead>
            <tbody>${s.items.slice(0,5).map(([nm,info])=>`<tr>
              <td style="font-size:11px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${nm}">${nm}</td>
              <td class="mn">${info.n}</td>
              <td class="mpr ${info.p&&info.p.sessions>1?'p':''}">${info.p?fmt(info.p.per_session)+'원':'—'}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>`;
      }).join('')}
    </div>

    <!-- ROW 2: bars + donut -->
    <div class="ins-row col12">
      <!-- LEFT: 두 바 차트 -->
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="icard c-all reveal" style="animation-delay:.3s">
          <div class="icard-head"><div class="icard-title">💰 원장님별 예상 매출</div></div>
          <div class="bar-list">
            ${activeDocs.map(d=>`<div class="bar-row">
              <span class="bar-lbl doc" style="color:${DHEX[d]}">${d}</span>
              <div class="bar-track">
                <div class="bar-fill" data-pct="${maxRev?S[d].rev/maxRev*100:0}" style="background:${DHEX[d]}">
                  <span class="bar-fill-lbl">${fmt(S[d].rev)}원</span>
                </div>
              </div>
              <span class="bar-val" style="color:${DHEX[d]}">${fmt(S[d].rev)}<span style="font-size:10px;color:var(--t3)">원</span></span>
            </div>`).join('')}
          </div>
        </div>
        <div class="icard reveal" style="animation-delay:.38s">
          <div class="icard-head"><div class="icard-title">📈 건당 평균 금액</div></div>
          <div class="bar-list">
            ${activeDocs.map(d=>`<div class="bar-row">
              <span class="bar-lbl doc" style="color:${DHEX[d]}">${d}</span>
              <div class="bar-track">
                <div class="bar-fill" data-pct="${maxAvg?S[d].avg/maxAvg*100:0}" style="background:${DHEX[d]}">
                  <span class="bar-fill-lbl">${fmt(S[d].avg)}원</span>
                </div>
              </div>
              <span class="bar-val" style="color:${DHEX[d]}">${fmt(S[d].avg)}<span style="font-size:10px;color:var(--t3)">원</span></span>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <!-- RIGHT: donut + top items -->
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="icard reveal" style="animation-delay:.35s">
          <div class="icard-head"><div class="icard-title">🔵 진료 건수 비중</div></div>
          <div class="donut-container">
            <div class="donut-wrap">
              <svg width="140" height="140" viewBox="0 0 140 140">${donutSVG}</svg>
              <div class="donut-center">
                <div class="donut-center-n">${rows.length}</div>
                <div class="donut-center-l">총 건</div>
              </div>
            </div>
            <div class="legend">
              ${activeDocs.map(d=>`<div class="leg-item">
                <div class="leg-dot" style="background:${DHEX[d]}"></div>
                <span class="leg-nm" style="color:${DHEX[d]}">${d}</span>
                <span class="leg-pct" style="color:${DHEX[d]}">${Math.round(S[d].dr.length/rows.length*100)}%</span>
                <span class="leg-n">${S[d].dr.length}건</span>
              </div>`).join('')}
            </div>
          </div>
        </div>
        <div class="icard reveal" style="animation-delay:.43s">
          <div class="icard-head"><div class="icard-title">🏆 시술 건수 TOP 8</div></div>
          <div class="bar-list">
            ${topItems.map(([nm,info])=>`<div class="bar-row" style="margin-bottom:3px">
              <span class="bar-lbl item" title="${nm}">${nm.length>17?nm.slice(0,16)+'…':nm}</span>
              <div class="bar-track" style="height:20px">
                <div class="bar-fill" data-pct="${info.n/maxN*100}" style="background:${DHEX[info.doc]||'#888'}22;border-left:3px solid ${DHEX[info.doc]||'#888'}">
                </div>
              </div>
              <span style="font-size:12px;font-family:'DM Mono',monospace;font-weight:700;min-width:28px;text-align:right;color:${DHEX[info.doc]||'#888'}">${info.n}</span>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  // Animate bars
  requestAnimationFrame(()=>{
    setTimeout(()=>{
      document.querySelectorAll('.bar-fill[data-pct]').forEach(el=>{
        el.style.width=el.dataset.pct+'%';
      });
    },80);
  });

  // Animate numbers
  document.querySelectorAll('[data-target]').forEach(el=>{
    const tgt=+el.dataset.target, suf=el.dataset.suf||'';
    const dur=900; let st=null;
    function tick(ts){
      if(!st)st=ts;
      const p=Math.min((ts-st)/dur,1), e=1-Math.pow(1-p,3);
      el.textContent=fmt(Math.floor(e*tgt))+suf;
      if(p<1)requestAnimationFrame(tick);
    }
    setTimeout(()=>requestAnimationFrame(tick),150);
  });
}

// ── HELPERS ──────────────────────────────────────────────────────
function fmt(n){return Number(n).toLocaleString('ko-KR')}
function srt(k){if(sortK===k)sortA=!sortA;else{sortK=k;sortA=true}render()}
function tog(f){fil[f]=!fil[f];document.getElementById('btn'+f[0].toUpperCase()+f.slice(1)).classList.toggle('on',fil[f]);render()}
function goTab(id,btn){
  ['tbl','ins'].forEach(t=>document.getElementById('tab-'+t).classList.add('hidden'));
  document.getElementById('tab-'+id).classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  if(id==='ins') renderInsight();
}