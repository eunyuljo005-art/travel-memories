document.addEventListener("DOMContentLoaded", () => {
  const RAW_COUNTRIES = [
    ["afghanistan", "아프가니스탄", "Afghanistan", "AFG", "004", "아시아", 33.9, 67.7, 4],
    ["albania", "알바니아", "Albania", "ALB", "008", "유럽", 41.1, 20.1, 6],
    ["algeria", "알제리", "Algeria", "DZA", "012", "아프리카", 28.0, 1.6, 4],
    ["andorra", "안도라", "Andorra", "AND", "020", "유럽", 42.5, 1.5, 8],
    ["angola", "앙골라", "Angola", "AGO", "024", "아프리카", -11.2, 17.8, 4],
    ["antigua-and-barbuda", "앤티가 바부다", "Antigua and Barbuda", "ATG", "028", "북아메리카", 17.0, -61.8, 8],
    ["argentina", "아르헨티나", "Argentina", "ARG", "032", "남아메리카", -38.4, -63.6, 4],
    ["armenia", "아르메니아", "Armenia", "ARM", "051", "아시아", 40.0, 45.0, 7],
    ["australia", "호주", "Australia", "AUS", "036", "오세아니아", -25.2, 133.7, 4],
    ["austria", "오스트리아", "Austria", "AUT", "040", "유럽", 47.5, 14.5, 6],
    ["azerbaijan", "아제르바이잔", "Azerbaijan", "AZE", "031", "아시아", 40.1, 47.5, 6],
    ["bahamas", "바하마", "Bahamas", "BHS", "044", "북아메리카", 25.0, -77.3, 6],
    ["bahrain", "바레인", "Bahrain", "BHR", "048", "아시아", 26.0, 50.5, 9],
    ["bangladesh", "방글라데시", "Bangladesh", "BGD", "050", "아시아", 23.6, 90.3, 6],
    ["barbados", "바베이도스", "Barbados", "BRB", "052", "북아메리카", 13.1, -59.5, 9],
    ["belarus", "벨라루스", "Belarus", "BLR", "112", "유럽", 53.7, 27.9, 5],
    ["belgium", "벨기에", "Belgium", "BEL", "056", "유럽", 50.5, 4.4, 7],
    ["belize", "벨리즈", "Belize", "BLZ", "084", "북아메리카", 17.1, -88.4, 7],
    ["benin", "베냉", "Benin", "BEN", "204", "아프리카", 9.3, 2.3, 6],
    ["bhutan", "부탄", "Bhutan", "BTN", "064", "아시아", 27.5, 90.4, 7],
    ["bolivia", "볼리비아", "Bolivia", "BOL", "068", "남아메리카", -16.2, -63.5, 4],
    ["bosnia-and-herzegovina", "보스니아 헤르체고비나", "Bosnia and Herzegovina", "BIH", "070", "유럽", 43.9, 17.6, 7],
    ["botswana", "보츠와나", "Botswana", "BWA", "072", "아프리카", -22.3, 24.6, 5],
    ["brazil", "브라질", "Brazil", "BRA", "076", "남아메리카", -14.2, -51.9, 4],
    ["brunei", "브루나이", "Brunei", "BRN", "096", "아시아", 4.5, 114.7, 8],
    ["bulgaria", "불가리아", "Bulgaria", "BGR", "100", "유럽", 42.7, 25.4, 6],
    ["burkina-faso", "부르키나파소", "Burkina Faso", "BFA", "854", "아프리카", 12.2, -1.5, 6],
    ["burundi", "부룬디", "Burundi", "BDI", "108", "아프리카", -3.3, 29.9, 7],
    ["cabo-verde", "카보베르데", "Cabo Verde", "CPV", "132", "아프리카", 16.0, -24.0, 7],
    ["cambodia", "캄보디아", "Cambodia", "KHM", "116", "아시아", 12.5, 104.9, 6],
    ["cameroon", "카메룬", "Cameroon", "CMR", "120", "아프리카", 7.3, 12.3, 5],
    ["canada", "캐나다", "Canada", "CAN", "124", "북아메리카", 56.1, -106.3, 3],
    ["central-african-republic", "중앙아프리카공화국", "Central African Republic", "CAF", "140", "아프리카", 6.6, 20.9, 5],
    ["chad", "차드", "Chad", "TCD", "148", "아프리카", 15.4, 18.7, 4],
    ["chile", "칠레", "Chile", "CHL", "152", "남아메리카", -35.6, -71.5, 4],
    ["china", "중국", "China", "CHN", "156", "아시아", 35.8, 104.1, 4],
    ["colombia", "콜롬비아", "Colombia", "COL", "170", "남아메리카", 4.5, -74.2, 5],
    ["comoros", "코모로", "Comoros", "COM", "174", "아프리카", -11.8, 43.8, 8],
    ["congo", "콩고공화국", "Congo", "COG", "178", "아프리카", -0.2, 15.8, 5],
    ["costa-rica", "코스타리카", "Costa Rica", "CRI", "188", "북아메리카", 9.7, -83.7, 7],
    ["cote-divoire", "코트디부아르", "Cote d'Ivoire", "CIV", "384", "아프리카", 7.5, -5.5, 6],
    ["croatia", "크로아티아", "Croatia", "HRV", "191", "유럽", 45.1, 15.2, 6],
    ["cuba", "쿠바", "Cuba", "CUB", "192", "북아메리카", 21.5, -77.7, 6],
    ["cyprus", "키프로스", "Cyprus", "CYP", "196", "아시아", 35.1, 33.4, 8],
    ["czechia", "체코", "Czechia", "CZE", "203", "유럽", 49.8, 15.4, 6],
    ["dr-congo", "콩고민주공화국", "Democratic Republic of the Congo", "COD", "180", "아프리카", -4.0, 21.7, 4],
    ["denmark", "덴마크", "Denmark", "DNK", "208", "유럽", 56.2, 9.5, 6],
    ["djibouti", "지부티", "Djibouti", "DJI", "262", "아프리카", 11.8, 42.5, 8],
    ["dominica", "도미니카 연방", "Dominica", "DMA", "212", "북아메리카", 15.4, -61.3, 9],
    ["dominican-republic", "도미니카공화국", "Dominican Republic", "DOM", "214", "북아메리카", 18.7, -70.1, 7],
    ["ecuador", "에콰도르", "Ecuador", "ECU", "218", "남아메리카", -1.8, -78.1, 6],
    ["egypt", "이집트", "Egypt", "EGY", "818", "아프리카", 26.8, 30.8, 5],
    ["el-salvador", "엘살바도르", "El Salvador", "SLV", "222", "북아메리카", 13.7, -88.8, 8],
    ["equatorial-guinea", "적도 기니", "Equatorial Guinea", "GNQ", "226", "아프리카", 1.6, 10.2, 8],
    ["eritrea", "에리트레아", "Eritrea", "ERI", "232", "아프리카", 15.1, 39.7, 6],
    ["estonia", "에스토니아", "Estonia", "EST", "233", "유럽", 58.5, 25.0, 6],
    ["eswatini", "에스와티니", "Eswatini", "SWZ", "748", "아프리카", -26.5, 31.4, 8],
    ["ethiopia", "에티오피아", "Ethiopia", "ETH", "231", "아프리카", 9.1, 40.4, 5],
    ["fiji", "피지", "Fiji", "FJI", "242", "오세아니아", -17.7, 178.0, 7],
    ["finland", "핀란드", "Finland", "FIN", "246", "유럽", 61.9, 25.7, 5],
    ["france", "프랑스", "France", "FRA", "250", "유럽", 46.2, 2.2, 5],
    ["gabon", "가봉", "Gabon", "GAB", "266", "아프리카", -0.8, 11.6, 6],
    ["gambia", "감비아", "Gambia", "GMB", "270", "아프리카", 13.4, -15.3, 8],
    ["georgia", "조지아", "Georgia", "GEO", "268", "아시아", 42.3, 43.3, 7],
    ["germany", "독일", "Germany", "DEU", "276", "유럽", 51.1, 10.4, 5],
    ["ghana", "가나", "Ghana", "GHA", "288", "아프리카", 7.9, -1.0, 6],
    ["greece", "그리스", "Greece", "GRC", "300", "유럽", 39.0, 21.8, 6],
    ["grenada", "그레나다", "Grenada", "GRD", "308", "북아메리카", 12.1, -61.6, 9],
    ["guatemala", "과테말라", "Guatemala", "GTM", "320", "북아메리카", 15.7, -90.2, 7],
    ["guinea", "기니", "Guinea", "GIN", "324", "아프리카", 9.9, -9.6, 6],
    ["guinea-bissau", "기니비사우", "Guinea-Bissau", "GNB", "624", "아프리카", 11.8, -15.1, 7],
    ["guyana", "가이아나", "Guyana", "GUY", "328", "남아메리카", 4.8, -58.9, 6],
    ["haiti", "아이티", "Haiti", "HTI", "332", "북아메리카", 18.9, -72.2, 8],
    ["honduras", "온두라스", "Honduras", "HND", "340", "북아메리카", 15.2, -86.2, 7],
    ["hungary", "헝가리", "Hungary", "HUN", "348", "유럽", 47.1, 19.5, 6],
    ["iceland", "아이슬란드", "Iceland", "ISL", "352", "유럽", 64.9, -19.0, 5],
    ["india", "인도", "India", "IND", "356", "아시아", 20.5, 78.9, 4],
    ["indonesia", "인도네시아", "Indonesia", "IDN", "360", "아시아", -0.7, 113.9, 4],
    ["iran", "이란", "Iran", "IRN", "364", "아시아", 32.4, 53.6, 4],
    ["iraq", "이라크", "Iraq", "IRQ", "368", "아시아", 33.2, 43.6, 5],
    ["ireland", "아일랜드", "Ireland", "IRL", "372", "유럽", 53.1, -7.6, 6],
    ["israel", "이스라엘", "Israel", "ISR", "376", "아시아", 31.0, 34.8, 7],
    ["italy", "이탈리아", "Italy", "ITA", "380", "유럽", 41.8, 12.5, 5],
    ["jamaica", "자메이카", "Jamaica", "JAM", "388", "북아메리카", 18.1, -77.2, 8],
    ["japan", "일본", "Japan", "JPN", "392", "아시아", 36.2, 138.2, 5],
    ["jordan", "요르단", "Jordan", "JOR", "400", "아시아", 30.5, 36.2, 7],
    ["kazakhstan", "카자흐스탄", "Kazakhstan", "KAZ", "398", "아시아", 48.0, 66.9, 4],
    ["kenya", "케냐", "Kenya", "KEN", "404", "아프리카", -0.02, 37.9, 5],
    ["kiribati", "키리바시", "Kiribati", "KIR", "296", "오세아니아", 1.8, -157.3, 6],
    ["kuwait", "쿠웨이트", "Kuwait", "KWT", "414", "아시아", 29.3, 47.4, 8],
    ["kyrgyzstan", "키르기스스탄", "Kyrgyzstan", "KGZ", "417", "아시아", 41.2, 74.7, 6],
    ["laos", "라오스", "Laos", "LAO", "418", "아시아", 19.8, 102.4, 6],
    ["latvia", "라트비아", "Latvia", "LVA", "428", "유럽", 56.8, 24.6, 6],
    ["lebanon", "레바논", "Lebanon", "LBN", "422", "아시아", 33.8, 35.8, 8],
    ["lesotho", "레소토", "Lesotho", "LSO", "426", "아프리카", -29.6, 28.2, 8],
    ["liberia", "라이베리아", "Liberia", "LBR", "430", "아프리카", 6.4, -9.4, 7],
    ["libya", "리비아", "Libya", "LBY", "434", "아프리카", 26.3, 17.2, 4],
    ["liechtenstein", "리히텐슈타인", "Liechtenstein", "LIE", "438", "유럽", 47.1, 9.5, 9],
    ["lithuania", "리투아니아", "Lithuania", "LTU", "440", "유럽", 55.1, 23.8, 6],
    ["luxembourg", "룩셈부르크", "Luxembourg", "LUX", "442", "유럽", 49.8, 6.1, 9],
    ["madagascar", "마다가스카르", "Madagascar", "MDG", "450", "아프리카", -18.7, 46.8, 5],
    ["malawi", "말라위", "Malawi", "MWI", "454", "아프리카", -13.2, 34.3, 6],
    ["malaysia", "말레이시아", "Malaysia", "MYS", "458", "아시아", 4.2, 101.9, 5],
    ["maldives", "몰디브", "Maldives", "MDV", "462", "아시아", 3.2, 73.2, 7],
    ["mali", "말리", "Mali", "MLI", "466", "아프리카", 17.5, -3.9, 4],
    ["malta", "몰타", "Malta", "MLT", "470", "유럽", 35.9, 14.3, 9],
    ["marshall-islands", "마셜 제도", "Marshall Islands", "MHL", "584", "오세아니아", 7.1, 171.1, 7],
    ["mauritania", "모리타니", "Mauritania", "MRT", "478", "아프리카", 21.0, -10.9, 4],
    ["mauritius", "모리셔스", "Mauritius", "MUS", "480", "아프리카", -20.3, 57.5, 8],
    ["mexico", "멕시코", "Mexico", "MEX", "484", "북아메리카", 23.6, -102.5, 4],
    ["micronesia", "미크로네시아", "Micronesia", "FSM", "583", "오세아니아", 7.4, 150.5, 7],
    ["moldova", "몰도바", "Moldova", "MDA", "498", "유럽", 47.4, 28.3, 7],
    ["monaco", "모나코", "Monaco", "MCO", "492", "유럽", 43.7, 7.4, 10],
    ["mongolia", "몽골", "Mongolia", "MNG", "496", "아시아", 46.8, 103.8, 4],
    ["montenegro", "몬테네그로", "Montenegro", "MNE", "499", "유럽", 42.7, 19.3, 7],
    ["morocco", "모로코", "Morocco", "MAR", "504", "아프리카", 31.7, -7.0, 5],
    ["mozambique", "모잠비크", "Mozambique", "MOZ", "508", "아프리카", -18.6, 35.5, 5],
    ["myanmar", "미얀마", "Myanmar", "MMR", "104", "아시아", 21.9, 95.9, 5],
    ["namibia", "나미비아", "Namibia", "NAM", "516", "아프리카", -22.9, 18.4, 5],
    ["nauru", "나우루", "Nauru", "NRU", "520", "오세아니아", -0.5, 166.9, 10],
    ["nepal", "네팔", "Nepal", "NPL", "524", "아시아", 28.3, 84.1, 6],
    ["netherlands", "네덜란드", "Netherlands", "NLD", "528", "유럽", 52.1, 5.2, 7],
    ["new-zealand", "뉴질랜드", "New Zealand", "NZL", "554", "오세아니아", -40.9, 174.8, 5],
    ["nicaragua", "니카라과", "Nicaragua", "NIC", "558", "북아메리카", 12.8, -85.2, 7],
    ["niger", "니제르", "Niger", "NER", "562", "아프리카", 17.6, 8.0, 5],
    ["nigeria", "나이지리아", "Nigeria", "NGA", "566", "아프리카", 9.0, 8.6, 5],
    ["north-korea", "북한", "North Korea", "PRK", "408", "아시아", 40.3, 127.5, 6],
    ["north-macedonia", "북마케도니아", "North Macedonia", "MKD", "807", "유럽", 41.6, 21.7, 7],
    ["norway", "노르웨이", "Norway", "NOR", "578", "유럽", 60.4, 8.4, 5],
    ["oman", "오만", "Oman", "OMN", "512", "아시아", 21.4, 55.9, 6],
    ["pakistan", "파키스탄", "Pakistan", "PAK", "586", "아시아", 30.3, 69.3, 5],
    ["palau", "팔라우", "Palau", "PLW", "585", "오세아니아", 7.5, 134.5, 8],
    ["palestine", "팔레스타인", "Palestine", "PSE", "275", "아시아", 31.9, 35.2, 8],
    ["panama", "파나마", "Panama", "PAN", "591", "북아메리카", 8.5, -80.7, 7],
    ["papua-new-guinea", "파푸아뉴기니", "Papua New Guinea", "PNG", "598", "오세아니아", -6.3, 143.9, 5],
    ["paraguay", "파라과이", "Paraguay", "PRY", "600", "남아메리카", -23.4, -58.4, 5],
    ["peru", "페루", "Peru", "PER", "604", "남아메리카", -9.1, -75.0, 4],
    ["philippines", "필리핀", "Philippines", "PHL", "608", "아시아", 12.8, 121.7, 5],
    ["poland", "폴란드", "Poland", "POL", "616", "유럽", 51.9, 19.1, 5],
    ["portugal", "포르투갈", "Portugal", "PRT", "620", "유럽", 39.3, -8.2, 6],
    ["qatar", "카타르", "Qatar", "QAT", "634", "아시아", 25.3, 51.1, 8],
    ["romania", "루마니아", "Romania", "ROU", "642", "유럽", 45.9, 24.9, 6],
    ["russia", "러시아", "Russia", "RUS", "643", "유럽·아시아", 61.5, 105.3, 3],
    ["rwanda", "르완다", "Rwanda", "RWA", "646", "아프리카", -1.9, 29.8, 7],
    ["saint-kitts-and-nevis", "세인트키츠 네비스", "Saint Kitts and Nevis", "KNA", "659", "북아메리카", 17.3, -62.7, 9],
    ["saint-lucia", "세인트루시아", "Saint Lucia", "LCA", "662", "북아메리카", 13.9, -60.9, 9],
    ["saint-vincent-and-the-grenadines", "세인트빈센트 그레나딘", "Saint Vincent and the Grenadines", "VCT", "670", "북아메리카", 12.9, -61.2, 9],
    ["samoa", "사모아", "Samoa", "WSM", "882", "오세아니아", -13.7, -172.1, 8],
    ["san-marino", "산마리노", "San Marino", "SMR", "674", "유럽", 43.9, 12.4, 10],
    ["sao-tome-and-principe", "상투메 프린시페", "Sao Tome and Principe", "STP", "678", "아프리카", 0.1, 6.6, 8],
    ["saudi-arabia", "사우디아라비아", "Saudi Arabia", "SAU", "682", "아시아", 23.8, 45.0, 4],
    ["senegal", "세네갈", "Senegal", "SEN", "686", "아프리카", 14.4, -14.4, 6],
    ["serbia", "세르비아", "Serbia", "SRB", "688", "유럽", 44.0, 21.0, 6],
    ["seychelles", "세이셸", "Seychelles", "SYC", "690", "아프리카", -4.6, 55.4, 8],
    ["sierra-leone", "시에라리온", "Sierra Leone", "SLE", "694", "아프리카", 8.4, -11.7, 7],
    ["singapore", "싱가포르", "Singapore", "SGP", "702", "아시아", 1.3, 103.8, 10],
    ["slovakia", "슬로바키아", "Slovakia", "SVK", "703", "유럽", 48.6, 19.6, 7],
    ["slovenia", "슬로베니아", "Slovenia", "SVN", "705", "유럽", 46.1, 14.9, 7],
    ["solomon-islands", "솔로몬 제도", "Solomon Islands", "SLB", "090", "오세아니아", -9.6, 160.1, 6],
    ["somalia", "소말리아", "Somalia", "SOM", "706", "아프리카", 5.1, 46.1, 5],
    ["south-africa", "남아프리카공화국", "South Africa", "ZAF", "710", "아프리카", -30.5, 22.9, 4],
    ["south-korea", "대한민국", "South Korea", "KOR", "410", "아시아", 35.9, 127.7, 6],
    ["south-sudan", "남수단", "South Sudan", "SSD", "728", "아프리카", 6.8, 31.3, 5],
    ["spain", "스페인", "Spain", "ESP", "724", "유럽", 40.4, -3.7, 5],
    ["sri-lanka", "스리랑카", "Sri Lanka", "LKA", "144", "아시아", 7.8, 80.7, 7],
    ["sudan", "수단", "Sudan", "SDN", "729", "아프리카", 12.8, 30.2, 4],
    ["suriname", "수리남", "Suriname", "SUR", "740", "남아메리카", 3.9, -56.0, 6],
    ["sweden", "스웨덴", "Sweden", "SWE", "752", "유럽", 60.1, 18.6, 5],
    ["switzerland", "스위스", "Switzerland", "CHE", "756", "유럽", 46.8, 8.2, 7],
    ["syria", "시리아", "Syria", "SYR", "760", "아시아", 34.8, 38.9, 6],
    ["tajikistan", "타지키스탄", "Tajikistan", "TJK", "762", "아시아", 38.8, 71.2, 6],
    ["tanzania", "탄자니아", "Tanzania", "TZA", "834", "아프리카", -6.3, 34.8, 5],
    ["thailand", "태국", "Thailand", "THA", "764", "아시아", 15.8, 100.9, 5],
    ["timor-leste", "동티모르", "Timor-Leste", "TLS", "626", "아시아", -8.8, 125.7, 8],
    ["togo", "토고", "Togo", "TGO", "768", "아프리카", 8.6, 0.8, 7],
    ["tonga", "통가", "Tonga", "TON", "776", "오세아니아", -21.1, -175.1, 8],
    ["trinidad-and-tobago", "트리니다드 토바고", "Trinidad and Tobago", "TTO", "780", "북아메리카", 10.6, -61.2, 8],
    ["tunisia", "튀니지", "Tunisia", "TUN", "788", "아프리카", 33.8, 9.5, 6],
    ["turkey", "튀르키예", "Turkey", "TUR", "792", "유럽·아시아", 38.9, 35.2, 5],
    ["turkmenistan", "투르크메니스탄", "Turkmenistan", "TKM", "795", "아시아", 38.9, 59.5, 5],
    ["tuvalu", "투발루", "Tuvalu", "TUV", "798", "오세아니아", -7.1, 177.6, 9],
    ["uganda", "우간다", "Uganda", "UGA", "800", "아프리카", 1.3, 32.2, 6],
    ["ukraine", "우크라이나", "Ukraine", "UKR", "804", "유럽", 48.3, 31.1, 5],
    ["united-arab-emirates", "아랍에미리트", "United Arab Emirates", "ARE", "784", "아시아", 23.4, 53.8, 7],
    ["united-kingdom", "영국", "United Kingdom", "GBR", "826", "유럽", 55.3, -3.4, 5],
    ["united-states", "미국", "United States", "USA", "840", "북아메리카", 37.0, -95.7, 4],
    ["uruguay", "우루과이", "Uruguay", "URY", "858", "남아메리카", -32.5, -55.7, 6],
    ["uzbekistan", "우즈베키스탄", "Uzbekistan", "UZB", "860", "아시아", 41.3, 64.5, 5],
    ["vanuatu", "바누아투", "Vanuatu", "VUT", "548", "오세아니아", -15.3, 166.9, 7],
    ["vatican-city", "바티칸 시국", "Vatican City", "VAT", "336", "유럽", 41.9, 12.4, 11],
    ["venezuela", "베네수엘라", "Venezuela", "VEN", "862", "남아메리카", 6.4, -66.5, 5],
    ["vietnam", "베트남", "Vietnam", "VNM", "704", "아시아", 14.0, 108.2, 5],
    ["yemen", "예멘", "Yemen", "YEM", "887", "아시아", 15.5, 48.5, 6],
    ["zambia", "잠비아", "Zambia", "ZMB", "894", "아프리카", -13.1, 27.8, 5],
    ["zimbabwe", "짐바브웨", "Zimbabwe", "ZWE", "716", "아프리카", -19.0, 29.1, 5]
  ];

  const COUNTRIES = RAW_COUNTRIES.map(([id, ko, en, iso3, numId, continent, lat, lng, zoom]) => ({
    id,
    ko,
    en,
    iso3,
    numId: String(numId).padStart(3, "0"),
    continent,
    lat,
    lng,
    zoom
  }));

  const BY_ID = new Map(COUNTRIES.map((c) => [c.id, c]));

  const BAD_WORDS = [
    "바보", "멍청이", "시발", "씨발", "병신", "좆", "지랄", "닥쳐", "꺼져", "미친놈", "미친년"
  ];

  const SCREEN_TITLES = {
    menu: "MAIN_MENU.EXE",
    map: "WORLD_MAP_195.EXE",
    passport: "PASSPORT_STAMPS.EXE",
    write: "WRITE_LOG.EXE",
    archive: "SAVED_LOGS.EXE",
    auth: "MEMBER_AUTH.EXE"
  };

  const TILE_SOURCES = {
    voyager: {
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      opts: {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap contributors"
      }
    },
    satellite: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      opts: {
        maxZoom: 18,
        attribution: "&copy; Esri"
      }
    },
    topo: {
      url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
      opts: {
        maxZoom: 17,
        attribution: "&copy; OpenStreetMap &copy; OpenTopoMap"
      }
    }
  };

  const STORAGE_KEY = "retro_setlog_195_stable";

  let state = loadState();
  let currentPhotoDataUrl = "";
  let resetConfirmArmed = false;
  let resetConfirmTimer = null;

  let leafletMap = null;
  let activeTileLayer = null;
  let currentLayerKey = "voyager";
  const countryMarkers = new Map();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          currentView: SCREEN_TITLES[parsed.currentView] ? parsed.currentView : "menu",
          user: parsed.user || null,
          selectedCountryId: BY_ID.has(parsed.selectedCountryId) ? parsed.selectedCountryId : "south-korea",
          logs: parsed.logs || {}
        };
      }
    } catch (e) {}
    return {
      currentView: "menu",
      user: null,
      selectedCountryId: "south-korea",
      logs: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function hasCountryLog(countryId) {
    return Array.isArray(state.logs[countryId]) && state.logs[countryId].length > 0;
  }

  function getOrderedPassportStamps() {
    const entries = [];
    COUNTRIES.forEach((c) => {
      const list = state.logs[c.id];
      if (Array.isArray(list) && list.length > 0) {
        const entry = list[0];
        entries.push({
          countryId: c.id,
          countryKo: c.ko,
          countryEn: c.en,
          continent: c.continent,
          entry
        });
      }
    });

    entries.sort((a, b) => {
      const seqDiff = Number(a.entry.stampSeq || 0) - Number(b.entry.stampSeq || 0);
      if (seqDiff !== 0) return seqDiff;
      return Number(a.entry.id || 0) - Number(b.entry.id || 0);
    });

    return entries.map((item, idx) => ({
      ...item,
      orderNumber: idx + 1
    }));
  }

  function filterProfanity(text) {
    let detected = false;
    let cleaned = text;

    BAD_WORDS.forEach((word) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "gi");
      if (regex.test(cleaned)) {
        detected = true;
        cleaned = cleaned.replace(regex, (match) => "*".repeat(match.length));
      }
    });

    return { cleaned, detected };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCountry(id) {
    return BY_ID.get(id) || BY_ID.get("south-korea") || COUNTRIES[0];
  }

  function detectContinentByLatLng(lat, lng) {
    if (lng >= -170 && lng <= -25 && lat >= 7) return "북아메리카";
    if (lng >= -95 && lng <= -30 && lat < 7) return "남아메리카";
    if (lng >= -25 && lng <= 55 && lat >= 35) return "유럽";
    if (lng >= -25 && lng <= 55 && lat < 35) return "아프리카";
    if (lng > 55 && lng <= 180 && lat >= -11) return "아시아";
    return "오세아니아";
  }

  function searchCountries(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES.filter(
      (c) =>
        c.ko.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.iso3.toLowerCase().includes(q) ||
        c.continent.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }

  function compressPhotoFile(file, maxSide = 900, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read_error"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(String(reader.result || ""));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (!w || !h) {
            resolve(String(reader.result || ""));
            return;
          }
          if (w > maxSide || h > maxSide) {
            if (w >= h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(String(reader.result || ""));
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          try {
            resolve(canvas.toDataURL("image/jpeg", quality));
          } catch (e) {
            resolve(String(reader.result || ""));
          }
        };
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  const screenTitleEl = document.getElementById("screenTitle");
  const topUserBadgeEl = document.getElementById("topUserBadge");
  const homeBtn = document.getElementById("homeBtn");

  const views = {
    menu: document.getElementById("view-menu"),
    map: document.getElementById("view-map"),
    passport: document.getElementById("view-passport"),
    write: document.getElementById("view-write"),
    archive: document.getElementById("view-archive"),
    auth: document.getElementById("view-auth")
  };

  const menuStampStatEl = document.getElementById("menuStampStat");
  const menuLogStatEl = document.getElementById("menuLogStat");

  const countrySearchInput = document.getElementById("countrySearchInput");
  const searchResultsEl = document.getElementById("searchResults");
  const mapSelectedInfoEl = document.getElementById("mapSelectedInfo");
  const mapStampCounterEl = document.getElementById("mapStampCounter");
  const mapTooltipEl = document.getElementById("mapTooltip");
  const mapStatusNoteEl = document.getElementById("mapStatusNote");
  const mapCountrySummaryEl = document.getElementById("mapCountrySummary");
  const goWriteFromMapBtn = document.getElementById("goWriteFromMapBtn");

  const passportStampBadgeEl = document.getElementById("passportStampBadge");
  const passportSubInfoEl = document.getElementById("passportSubInfo");
  const passportStampGridEl = document.getElementById("passportStampGrid");

  const writeCountrySearch = document.getElementById("writeCountrySearch");
  const countrySelect = document.getElementById("countrySelect");
  const ratingSelect = document.getElementById("ratingSelect");
  const visitDateInput = document.getElementById("visitDateInput");
  const photoFileNameEl = document.getElementById("photoFileName");
  const photoInput = document.getElementById("photoInput");
  const photoPreviewWrap = document.getElementById("photoPreviewWrap");
  const photoPreviewImg = document.getElementById("photoPreviewImg");
  const noteInput = document.getElementById("noteInput");
  const logForm = document.getElementById("logForm");
  const writeNoticeEl = document.getElementById("writeNotice");
  const saveLogBtn = document.getElementById("saveLogBtn");

  const archiveCountryFilter = document.getElementById("archiveCountryFilter");
  const archiveListEl = document.getElementById("archiveList");
  const resetLogsBtn = document.getElementById("resetLogsBtn");

  const authForm = document.getElementById("authForm");
  const nicknameInput = document.getElementById("nicknameInput");
  const authNoticeEl = document.getElementById("authNotice");

  function resetPhotoUi() {
    currentPhotoDataUrl = "";
    if (photoInput) photoInput.value = "";
    if (photoFileNameEl) photoFileNameEl.textContent = "선택된 사진 없음";
    if (photoPreviewImg) photoPreviewImg.src = "";
    if (photoPreviewWrap) photoPreviewWrap.classList.add("hidden");
  }

  function disarmResetConfirm() {
    resetConfirmArmed = false;
    if (resetConfirmTimer) {
      clearTimeout(resetConfirmTimer);
      resetConfirmTimer = null;
    }
    if (resetLogsBtn) {
      resetLogsBtn.textContent = "전체 초기화";
    }
  }

  function armResetConfirm() {
    resetConfirmArmed = true;
    if (resetLogsBtn) {
      resetLogsBtn.textContent = "한 번 더 눌러서 초기화";
    }
    if (resetConfirmTimer) {
      clearTimeout(resetConfirmTimer);
    }
    resetConfirmTimer = setTimeout(() => {
      disarmResetConfirm();
    }, 5000);
  }

  function populateCountrySelect(list, selectedId) {
    if (!countrySelect) return;
    countrySelect.innerHTML = "";
    const targetList = list.length > 0 ? list : COUNTRIES;

    targetList.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      const done = hasCountryLog(c.id);
      opt.textContent = `${done ? "[기록완료] " : ""}${c.ko} (${c.en})`;
      countrySelect.appendChild(opt);
    });

    if (BY_ID.has(selectedId) && targetList.some((c) => c.id === selectedId)) {
      countrySelect.value = selectedId;
    } else if (targetList[0]) {
      countrySelect.value = targetList[0].id;
    }
  }

  function populateArchiveFilter() {
    if (!archiveCountryFilter) return;
    const prev = archiveCountryFilter.value || "ALL";
    archiveCountryFilter.innerHTML = `<option value="ALL">전체 국가 보기 (195개국)</option>`;
    COUNTRIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.ko} (${c.en})`;
      archiveCountryFilter.appendChild(opt);
    });
    archiveCountryFilter.value = prev;
  }

  function applyTileLayer(layerKey) {
    if (!leafletMap || !window.L) return;
    const cfg = TILE_SOURCES[layerKey] || TILE_SOURCES.voyager;
    currentLayerKey = TILE_SOURCES[layerKey] ? layerKey : "voyager";

    if (activeTileLayer) {
      leafletMap.removeLayer(activeTileLayer);
    }
    activeTileLayer = window.L.tileLayer(cfg.url, cfg.opts).addTo(leafletMap);

    document.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.classList.toggle("active-layer", btn.dataset.layer === currentLayerKey);
    });
  }

  function updateMapMarkers() {
    countryMarkers.forEach((marker, cid) => {
      const stamped = hasCountryLog(cid);
      const selected = cid === state.selectedCountryId;

      marker.setStyle({
        radius: selected ? 9 : stamped ? 7.5 : 5.5,
        color: selected ? "#ffd166" : "#171717",
        weight: selected ? 2.5 : 1.5,
        fillColor: selected ? "#246a5a" : stamped ? "#d94e3a" : "#ffe89e",
        fillOpacity: 0.92
      });

      if (selected) {
        marker.bringToFront();
      }
    });
  }

  function focusCountryOnMap(countryId) {
    const c = getCountry(countryId);
    if (leafletMap && Number.isFinite(c.lat) && Number.isFinite(c.lng)) {
      leafletMap.setView([c.lat, c.lng], Math.max(2, Math.min(c.zoom, 7)), { animate: true });
    }
  }

  function initLeafletWorldMap() {
    const mapEl = document.getElementById("leafletWorldMap");
    if (!mapEl || leafletMap) return;

    if (!window.L) {
      if (mapStatusNoteEl) {
        mapStatusNoteEl.textContent = "* 지도 라이브러리를 불러오지 못했어. 위 검색창으로 195개국을 선택할 수 있어.";
      }
      return;
    }

    leafletMap = window.L.map(mapEl, {
      worldCopyJump: true,
      minZoom: 1,
      maxZoom: 14
    }).setView([24, 15], 2);

    applyTileLayer(currentLayerKey);

    COUNTRIES.forEach((c) => {
      const marker = window.L.circleMarker([c.lat, c.lng], {
        radius: 5.5,
        color: "#171717",
        weight: 1.5,
        fillColor: "#ffe89e",
        fillOpacity: 0.92
      }).addTo(leafletMap);

      marker.on("mouseover", () => {
        if (mapTooltipEl) {
          mapTooltipEl.textContent = `${c.continent} · ${c.ko} (${c.en})`;
          mapTooltipEl.classList.remove("hidden");
        }
      });

      marker.on("mouseout", () => {
        if (mapTooltipEl) mapTooltipEl.classList.add("hidden");
      });

      marker.on("click", () => {
        state.selectedCountryId = c.id;
        saveState();
        renderMapView();
        renderWriteView();
      });

      countryMarkers.set(c.id, marker);
    });

    leafletMap.on("mousemove", (e) => {
      if (!mapTooltipEl || !e.latlng) return;
      if (mapTooltipEl.classList.contains("hidden")) {
        mapTooltipEl.textContent = detectContinentByLatLng(e.latlng.lat, e.latlng.lng);
        mapTooltipEl.classList.remove("hidden");
      }
    });

    leafletMap.on("mouseout", () => {
      if (mapTooltipEl) mapTooltipEl.classList.add("hidden");
    });

    if (mapStatusNoteEl) {
      mapStatusNoteEl.textContent = "* OpenStreetMap / 위성 / 지형 타일 지원 — 마우스 오버 시 대륙명이 표시되고 마커 클릭이나 검색으로 195개국을 선택해.";
    }

    updateMapMarkers();
    focusCountryOnMap(state.selectedCountryId);
  }

  function renderPassportView() {
    if (!passportStampGridEl) return;
    const orderedStamps = getOrderedPassportStamps();

    if (passportStampBadgeEl) {
      passportStampBadgeEl.textContent = `${orderedStamps.length} / ${COUNTRIES.length} STAMPS`;
    }

    if (passportSubInfoEl) {
      passportSubInfoEl.textContent =
        orderedStamps.length > 0
          ? `기록 순서대로 총 ${orderedStamps.length}개 스탬프가 찍혔어. (최근 스탬프: #${String(orderedStamps.length).padStart(2, "0")} ${orderedStamps[orderedStamps.length - 1].countryKo})`
          : "아직 찍힌 스탬프가 없어. [01] 세계지도 & 나라 검색에서 기록을 남기면 순서대로 찍혀!";
    }

    passportStampGridEl.innerHTML = "";

    if (orderedStamps.length === 0) {
      const emptySlot = document.createElement("div");
      emptySlot.className = "stamp-slot";
      emptySlot.innerHTML = `
        <span class="stamp-order">STAMP #01</span>
        <div class="stamp-country">빈 여권 페이지</div>
        <div class="stamp-meta">첫 여행 기록을 남기면 이곳에 #01 스탬프가 찍혀.</div>
        <button type="button" class="retro-btn small primary stamp-btn" data-go="map">지도에서 기록하기 →</button>
      `;
      passportStampGridEl.appendChild(emptySlot);
      return;
    }

    orderedStamps.forEach((item) => {
      const slot = document.createElement("div");
      slot.className = "stamp-slot stamped";
      const seqLabel = `STAMP #${String(item.orderNumber).padStart(2, "0")}`;
      const stars = "★".repeat(item.entry.rating || 5);
      const stampDate = item.entry.visitDate || item.entry.createdAt || "";

      slot.innerHTML = `
        <span class="stamp-order">${seqLabel}</span>
        <div class="stamp-country">${escapeHtml(item.countryKo)}</div>
        <div class="stamp-meta">${escapeHtml(item.countryEn)} · ${stars}<br />${escapeHtml(stampDate)}</div>
        <button type="button" class="retro-btn small stamp-btn" data-open-log="${escapeHtml(item.countryId)}">기록 보기</button>
      `;
      passportStampGridEl.appendChild(slot);
    });
  }

  function renderSearchResults() {
    if (!searchResultsEl || !countrySearchInput) return;
    const q = countrySearchInput.value.trim();
    searchResultsEl.innerHTML = "";

    if (!q) return;

    const hits = searchCountries(q).slice(0, 24);
    if (hits.length === 0) {
      const span = document.createElement("span");
      span.className = "sub-note";
      span.textContent = "일치하는 나라가 없어.";
      searchResultsEl.appendChild(span);
      return;
    }

    hits.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-hit";
      btn.dataset.pickCountry = c.id;
      const stamped = hasCountryLog(c.id);
      if (stamped) btn.classList.add("stamped");
      if (c.id === state.selectedCountryId) btn.classList.add("active");
      btn.textContent = `${stamped ? "★ " : ""}${c.ko} (${c.en}) · ${c.continent}`;
      searchResultsEl.appendChild(btn);
    });
  }

  function goView(viewName) {
    if (!views[viewName]) return;
    disarmResetConfirm();
    state.currentView = viewName;
    saveState();
    renderAll();

    if (viewName === "map") {
      initLeafletWorldMap();
      if (leafletMap) {
        setTimeout(() => {
          leafletMap.invalidateSize();
          focusCountryOnMap(state.selectedCountryId);
        }, 40);
      }
    }
  }

  function renderViewVisibility() {
    Object.entries(views).forEach(([key, el]) => {
      if (el) el.classList.toggle("hidden", key !== state.currentView);
    });
    if (screenTitleEl) {
      screenTitleEl.textContent = SCREEN_TITLES[state.currentView] || "MAIN_MENU.EXE";
    }
    if (homeBtn) {
      homeBtn.classList.toggle("hidden", state.currentView === "menu");
    }
  }

  function renderHeader() {
    if (topUserBadgeEl) {
      topUserBadgeEl.textContent = state.user ? `USER: ${state.user}` : "GUEST";
    }
  }

  function renderStats() {
    let stamped = 0;
    let totalLogs = 0;

    COUNTRIES.forEach((c) => {
      const list = state.logs[c.id] || [];
      if (list.length > 0) stamped += 1;
      totalLogs += list.length;
    });

    if (menuStampStatEl) menuStampStatEl.textContent = `스탬프: ${stamped} / ${COUNTRIES.length}`;
    if (menuLogStatEl) menuLogStatEl.textContent = `총 기록: ${totalLogs}개`;
    if (mapStampCounterEl) mapStampCounterEl.textContent = `STAMPS: ${stamped}/${COUNTRIES.length}`;
  }

  function renderMapView() {
    const selected = getCountry(state.selectedCountryId);
    const logs = state.logs[selected.id] || [];

    if (mapSelectedInfoEl) {
      mapSelectedInfoEl.textContent = `선택 국가: ${selected.ko} (${selected.en}) · ${selected.continent}`;
    }

    if (mapCountrySummaryEl) {
      if (logs.length === 0) {
        mapCountrySummaryEl.textContent = "미기록 · 저장 가능";
      } else {
        const avg = Number(logs[0].rating || 0).toFixed(1);
        mapCountrySummaryEl.textContent = `저장 완료(중복 불가) · ★ ${avg}`;
      }
    }

    if (goWriteFromMapBtn) {
      goWriteFromMapBtn.textContent = logs.length > 0 ? "저장된 로그 보기 →" : "이 나라 기록 남기기 →";
    }

    updateMapMarkers();
    renderSearchResults();
  }

  function syncWriteDuplicateGuard() {
    const cid = (countrySelect && countrySelect.value) || state.selectedCountryId;
    const c = getCountry(cid);
    const alreadySaved = hasCountryLog(cid);

    if (saveLogBtn) {
      saveLogBtn.disabled = alreadySaved;
      saveLogBtn.textContent = alreadySaved
        ? `${c.ko}은(는) 이미 저장된 나라야 (중복 저장 불가)`
        : "[SAVE] 스탬프 찍고 기록 저장하기";
    }

    if (writeNoticeEl) {
      if (alreadySaved) {
        writeNoticeEl.textContent = `${c.ko}은(는) 이미 기록이 저장돼서 같은 나라를 여러 번 저장할 수 없어. [03] 저장된 로그 보기에서 확인해 봐!`;
      } else if (!state.user) {
        writeNoticeEl.textContent = "기록 저장 시 로그인이 필요해. ([04] 회원가입 / 로그인 메뉴에서 등록 가능)";
      } else if (
        writeNoticeEl.textContent.includes("이미 기록이 저장돼서") ||
        writeNoticeEl.textContent.includes("로그인이 필요해")
      ) {
        writeNoticeEl.textContent = "";
      }
    }
  }

  function renderWriteView() {
    const q = writeCountrySearch ? writeCountrySearch.value : "";
    const filtered = q.trim() ? searchCountries(q) : COUNTRIES;
    populateCountrySelect(filtered, state.selectedCountryId);
    syncWriteDuplicateGuard();
  }

  function renderArchiveView() {
    if (!archiveListEl) return;
    const filterVal = (archiveCountryFilter && archiveCountryFilter.value) || "ALL";
    const combined = [];

    COUNTRIES.forEach((c) => {
      if (filterVal !== "ALL" && filterVal !== c.id) return;
      const list = state.logs[c.id] || [];
      list.forEach((item) => {
        combined.push({
          ...item,
          countryKo: c.ko,
          countryEn: c.en
        });
      });
    });

    combined.sort((a, b) => Number(b.id) - Number(a.id));
    archiveListEl.innerHTML = "";

    if (combined.length === 0) {
      const p = document.createElement("p");
      p.className = "empty-msg";
      p.textContent = "아직 저장된 기록이 없어. [01] 세계지도 & 나라 검색에서 첫 로그를 남겨봐!";
      archiveListEl.appendChild(p);
      return;
    }

    combined.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "log-card";

      const top = document.createElement("div");
      top.className = "log-top";
      const stars = "★".repeat(entry.rating) + "☆".repeat(5 - entry.rating);
      top.innerHTML = `<span>${escapeHtml(entry.countryKo)} · ${stars}</span><span>@${escapeHtml(entry.author)}</span>`;
      card.appendChild(top);

      if (entry.photo) {
        const img = document.createElement("img");
        img.src = entry.photo;
        img.alt = `${entry.countryKo} 여행 사진`;
        card.appendChild(img);
      }

      const note = document.createElement("p");
      note.className = "log-note";
      note.textContent = entry.note;
      card.appendChild(note);

      const meta = document.createElement("div");
      meta.className = "log-meta";
      const dateText = entry.visitDate ? `방문일: ${entry.visitDate}` : `작성: ${entry.createdAt}`;
      meta.textContent = `${entry.countryEn} · ${dateText}`;
      card.appendChild(meta);

      archiveListEl.appendChild(card);
    });
  }

  function renderAuthView() {
    if (nicknameInput) nicknameInput.value = state.user || "";
    if (authNoticeEl && !authNoticeEl.textContent) {
      authNoticeEl.textContent = state.user
        ? `현재 로그인 중: @${state.user}`
        : "현재 게스트 상태야.";
    }
  }

  function renderAll() {
    renderHeader();
    renderViewVisibility();
    renderStats();
    renderMapView();
    renderPassportView();
    renderWriteView();
    renderArchiveView();
    renderAuthView();
  }

  document.addEventListener("click", (e) => {
    const resetBtnHit = e.target.closest("#resetLogsBtn");
    if (resetBtnHit) {
      const hasAnyLogs = COUNTRIES.some((c) => hasCountryLog(c.id));
      if (!hasAnyLogs) {
        disarmResetConfirm();
        return;
      }
      if (!resetConfirmArmed) {
        armResetConfirm();
        return;
      }
      disarmResetConfirm();
      state.logs = {};
      saveState();
      renderAll();
      return;
    }

    if (resetConfirmArmed) {
      disarmResetConfirm();
    }

    const openLogBtn = e.target.closest("[data-open-log]");
    if (openLogBtn && BY_ID.has(openLogBtn.dataset.openLog)) {
      if (archiveCountryFilter) {
        archiveCountryFilter.value = openLogBtn.dataset.openLog;
      }
      goView("archive");
      return;
    }

    const layerBtn = e.target.closest("[data-layer]");
    if (layerBtn) {
      applyTileLayer(layerBtn.dataset.layer);
      return;
    }

    const goTarget = e.target.closest("[data-go]");
    if (goTarget) {
      goView(goTarget.dataset.go);
      return;
    }

    if (e.target.closest("#homeBtn")) {
      goView("menu");
      return;
    }

    const pickTarget = e.target.closest("[data-pick-country]");
    if (pickTarget && BY_ID.has(pickTarget.dataset.pickCountry)) {
      state.selectedCountryId = pickTarget.dataset.pickCountry;
      saveState();
      renderMapView();
      renderWriteView();
      focusCountryOnMap(state.selectedCountryId);
      return;
    }

    if (e.target.closest("#clearSearchBtn")) {
      if (countrySearchInput) countrySearchInput.value = "";
      renderSearchResults();
      return;
    }

    if (e.target.closest("#goWriteFromMapBtn")) {
      if (hasCountryLog(state.selectedCountryId)) {
        if (archiveCountryFilter) archiveCountryFilter.value = state.selectedCountryId;
        goView("archive");
      } else {
        if (writeNoticeEl) writeNoticeEl.textContent = "";
        goView("write");
      }
      return;
    }

    if (e.target.closest("#pickGalleryBtn")) {
      if (photoInput) photoInput.click();
      return;
    }

    if (e.target.closest("#clearPhotoBtn")) {
      resetPhotoUi();
      return;
    }

    if (e.target.closest("#logoutBtn")) {
      state.user = null;
      saveState();
      if (nicknameInput) nicknameInput.value = "";
      if (authNoticeEl) authNoticeEl.textContent = "로그아웃됐어.";
      renderHeader();
    }
  });

  if (countrySearchInput) {
    countrySearchInput.addEventListener("input", renderSearchResults);
  }

  if (writeCountrySearch) {
    writeCountrySearch.addEventListener("input", () => {
      const filtered = writeCountrySearch.value.trim()
        ? searchCountries(writeCountrySearch.value)
        : COUNTRIES;
      populateCountrySelect(filtered, state.selectedCountryId);
      if (countrySelect && countrySelect.value && BY_ID.has(countrySelect.value)) {
        state.selectedCountryId = countrySelect.value;
        saveState();
      }
      syncWriteDuplicateGuard();
    });
  }

  if (countrySelect) {
    countrySelect.addEventListener("change", () => {
      if (BY_ID.has(countrySelect.value)) {
        state.selectedCountryId = countrySelect.value;
        saveState();
        renderMapView();
        focusCountryOnMap(state.selectedCountryId);
      }
      syncWriteDuplicateGuard();
    });
  }

  if (photoInput) {
    photoInput.addEventListener("change", async () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;

      const isImage =
        (file.type && file.type.startsWith("image/")) ||
        /\.(jpe?g|png|gif|webp|heic|heif)$/i.test(file.name || "");

      if (!isImage) {
        if (writeNoticeEl) writeNoticeEl.textContent = "이미지 파일만 선택할 수 있어.";
        resetPhotoUi();
        return;
      }

      if (writeNoticeEl) writeNoticeEl.textContent = "갤러리 사진 불러오는 중...";
      try {
        currentPhotoDataUrl = await compressPhotoFile(file);
        if (photoFileNameEl) photoFileNameEl.textContent = file.name || "선택된 사진";
        if (photoPreviewImg) photoPreviewImg.src = currentPhotoDataUrl;
        if (photoPreviewWrap) photoPreviewWrap.classList.remove("hidden");
        if (writeNoticeEl) writeNoticeEl.textContent = "";
      } catch (e) {
        if (writeNoticeEl) writeNoticeEl.textContent = "사진을 불러오지 못했어. 다른 사진으로 시도해 봐.";
      }
    });
  }

  if (noteInput) {
    noteInput.addEventListener("input", () => {
      const cid = (countrySelect && countrySelect.value) || state.selectedCountryId;
      if (hasCountryLog(cid)) {
        syncWriteDuplicateGuard();
        return;
      }
      const { detected } = filterProfanity(noteInput.value);
      if (writeNoticeEl) {
        writeNoticeEl.textContent = detected
          ? "부적절한 표현이 감지돼서 저장할 때 별표(*)로 자동 처리돼."
          : "";
      }
    });
  }

  if (logForm) {
    logForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const cid = (countrySelect && countrySelect.value) || state.selectedCountryId;
      const c = getCountry(cid);

      if (hasCountryLog(cid)) {
        syncWriteDuplicateGuard();
        return;
      }

      if (!state.user) {
        if (writeNoticeEl) {
          writeNoticeEl.textContent = "먼저 [04] 회원가입 / 로그인 메뉴에서 닉네임을 등록해 줘!";
        }
        return;
      }

      const rawNote = noteInput ? noteInput.value.trim() : "";
      if (!rawNote) return;

      const { cleaned, detected } = filterProfanity(rawNote);
      const nextStampSeq = getOrderedPassportStamps().length + 1;
      const selectedDate =
        (visitDateInput && visitDateInput.value) ||
        new Date().toISOString().slice(0, 10);
      state.selectedCountryId = cid;

      state.logs[cid] = [
        {
          id: Date.now(),
          stampSeq: nextStampSeq,
          author: state.user,
          rating: Number(ratingSelect ? ratingSelect.value : 5),
          visitDate: selectedDate,
          note: cleaned,
          photo: currentPhotoDataUrl,
          createdAt: new Date().toLocaleString("ko-KR", {
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
          })
        }
      ];

      saveState();

      if (noteInput) noteInput.value = "";
      resetPhotoUi();
      if (writeNoticeEl) {
        writeNoticeEl.textContent = detected
          ? `${c.ko} 기록이 욕설 필터링 후 저장됐어! (#${String(nextStampSeq).padStart(2, "0")} 스탬프 찍힘)`
          : `${c.ko} 기록 저장 완료! (#${String(nextStampSeq).padStart(2, "0")} 스탬프 찍힘)`;
      }

      renderStats();
      renderMapView();
      renderPassportView();
      renderWriteView();
      renderArchiveView();
    });
  }

  if (archiveCountryFilter) {
    archiveCountryFilter.addEventListener("change", renderArchiveView);
  }

  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nick = nicknameInput ? nicknameInput.value.trim() : "";
      const check = filterProfanity(nick);

      if (nick.length < 2) {
        if (authNoticeEl) authNoticeEl.textContent = "닉네임은 2자 이상 입력해 줘.";
        return;
      }
      if (check.detected) {
        if (authNoticeEl) authNoticeEl.textContent = "부적절한 단어가 들어가서 사용할 수 없어.";
        return;
      }

      state.user = nick;
      saveState();
      if (authNoticeEl) authNoticeEl.textContent = `@${nick} 님으로 로그인됐어!`;
      renderHeader();
    });
  }

  if (visitDateInput && !visitDateInput.value) {
    visitDateInput.value = new Date().toISOString().slice(0, 10);
  }

  populateCountrySelect(COUNTRIES, state.selectedCountryId);
  populateArchiveFilter();
  renderAll();
  initLeafletWorldMap();
});