// ─── UNIVERSITY DATA (Fixed & Complete) ────────────────────────────────────
const universityData = {
    india: [
        { name: "IIT Bombay", country: "India", flag: "🇮🇳", img: "https://tse3.mm.bing.net/th/id/OIP.4hkb8pWOMX61NgCUJOq6bAHaDh?pid=Api&P=0&h=180", degrees: "Engineering, CS, AI", fees: "₹2–2.5 Lakh/year", living: "₹15k–20k/month", rank: "#1 India" },
        { name: "IIT Delhi", country: "India", flag: "🇮🇳", img: "https://tse1.mm.bing.net/th/id/OIP.-b9YguL_0Pa11OuS2gGwugHaEK?pid=Api&P=0&h=180", degrees: "Engineering, CS", fees: "₹2 Lakh/year", living: "₹18k/month", rank: "#2 India" },
        { name: "Delhi University", country: "India", flag: "🇮🇳", img: "https://imagesvs.oneindia.com/img/2026/06/delhi-university-01-1782531112.jpg", degrees: "Arts, Commerce, Science", fees: "₹20k/year", living: "₹15k/month", rank: "#3 India" },
        { name: "IIT Kanpur", country: "India", flag: "🇮🇳", img: "https://tse3.mm.bing.net/th/id/OIP.IxuH_yrqROhYdD7HDmmTMQHaFS?pid=Api&P=0&h=180", degrees: "Engineering, CS", fees: "₹2.2 Lakh/year", living: "₹16k–18k/month", rank: "#4 India" },
        { name: "IIT Madras", country: "India", flag: "🇮🇳", img: "https://studyatuniversity.com/wp-content/uploads/2023/12/Indian-Institute-Of-Technology-Madras-Iitm-In-India.jpg", degrees: "Engineering, AI", fees: "₹2 Lakh/year", living: "₹15k–20k/month", rank: "#5 India" },
        { name: "University of Hyderabad", country: "India", flag: "🇮🇳", img: "https://hyderabadmail.com/wp-content/uploads/2025/06/University-of-Hyderabad-among-top-five-Central-Universities-in-Indias-IIRF-2025.jpeg", degrees: "Science, Humanities", fees: "₹30k/year", living: "₹12k–15k/month", rank: "Top 10 India" },
        { name: "Manipal University", country: "India", flag: "🇮🇳", img: "https://tse1.mm.bing.net/th/id/OIP.oH3RF1sjML9jGHvsnEVwswHaDA?pid=Api&P=0&h=180", degrees: "Medical, Engineering", fees: "₹1.5–₹3 Lakh/year", living: "₹15k–₹22k/month", rank: "Top 15 India" },
        { name: "Amity University", country: "India", flag: "🇮🇳", img: "https://tse4.mm.bing.net/th/id/OIP.l0lYuf4jhw71N6yioxHGTwHaEK?pid=Api&P=0&h=180", degrees: "Business, Law, CS", fees: "₹1–₹3 Lakh/year", living: "₹15k–₹20k/month", rank: "Top 20 India" },
        { name: "Anna University", country: "India", flag: "🇮🇳", img: "https://tse3.mm.bing.net/th/id/OIP.2t8NgdNwTjCyCEEPBLmuvwHaDK?pid=Api&P=0&h=180", degrees: "Engineering, Architecture", fees: "₹50k–₹1 Lakh/year", living: "₹12k–₹16k/month", rank: "Top 10 India" },
        { name: "Bangalore University", country: "India", flag: "🇮🇳", img: "https://www.vidyavision.com/CollegeUploads/Photos/2022-08-1-12-44-34_bu13.jpg", degrees: "Science, Arts", fees: "₹25k/year", living: "₹12k/month", rank: "Top 20 India" }
    ],
    usa: [
        { name: "Harvard University", country: "USA", flag: "🇺🇸", img: "https://images.unsplash.com/photo-1592494804071-faea15d93a8a?w=600", degrees: "Business, Law, Medicine", fees: "$50k–55k/year", living: "$2,500/month", rank: "#1 World" },
        { name: "MIT", country: "USA", flag: "🇺🇸", img: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600", degrees: "CS, AI, Engineering", fees: "$53k/year", living: "$2,000/month", rank: "#2 World" },
        { name: "Stanford University", country: "USA", flag: "🇺🇸", img: "https://wallpapercave.com/wp/wp2017263.jpg", degrees: "AI, Business, CS", fees: "$52k/year", living: "$2,500/month", rank: "#3 World" },
        { name: "Yale University", country: "USA", flag: "🇺🇸", img: "https://tse1.mm.bing.net/th/id/OIP.QRfFR31sicypd0TDiZDNEAHaEl?pid=Api&P=0&h=180", degrees: "Law, Arts, Medicine", fees: "$55k/year", living: "$2,200/month", rank: "#5 World" },
        { name: "Princeton University", country: "USA", flag: "🇺🇸", img: "https://tse3.mm.bing.net/th/id/OIP.zlZXkjBgNkn5ciE96nxbHwHaE7?pid=Api&P=0&h=180", degrees: "Engineering, CS, Sciences", fees: "$53k/year", living: "$2,000/month", rank: "#6 World" },
        { name: "Columbia University", country: "USA", flag: "🇺🇸", img: "https://tse1.mm.bing.net/th/id/OIP.iiwVxzwFkeUDv4zspWmncQHaE8?pid=Api&P=0&h=180", degrees: "Business, Journalism", fees: "$60k/year", living: "$2,400/month", rank: "#8 World" },
        { name: "UC Berkeley", country: "USA", flag: "🇺🇸", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600", degrees: "Engineering, Science, CS", fees: "$45k/year", living: "$2,300/month", rank: "#10 World" },
        { name: "University of Chicago", country: "USA", flag: "🇺🇸", img: "https://tse3.mm.bing.net/th/id/OIP.HMySrmC_X_F3ZkEzMK1IbAHaEK?pid=Api&P=0&h=180", degrees: "Economics, CS, Business", fees: "$58k/year", living: "$2,300/month", rank: "#11 World" },
        { name: "Carnegie Mellon", country: "USA", flag: "🇺🇸", img: "https://tse2.mm.bing.net/th/id/OIP.3lOOQZFOFD_2tYA7GkkEGQHaFc?pid=Api&P=0&h=180", degrees: "CS, Robotics, AI", fees: "$55k/year", living: "$2,100/month", rank: "#15 World" },
        { name: "New York University", country: "USA", flag: "🇺🇸", img: "https://tse2.mm.bing.net/th/id/OIP.3lOOQZFOFD_2tYA7GkkEGQHaFc?pid=Api&P=0&h=180", degrees: "Business, Arts, Law", fees: "$52k/year", living: "$2,400/month", rank: "#20 World" }
    ],
    uk: [
        { name: "Oxford University", country: "UK", flag: "🇬🇧", img: "https://tse4.mm.bing.net/th/id/OIP.6HzsFiJWxDu-0IcaEdB-dAHaE8?pid=Api&P=0&h=180", degrees: "Law, Humanities, Medicine", fees: "£30k/year", living: "£1,500/month", rank: "#1 UK" },
        { name: "Cambridge University", country: "UK", flag: "🇬🇧", img: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600", degrees: "Science, Law, Engineering", fees: "£30k/year", living: "£1,300/month", rank: "#2 UK" },
        { name: "Imperial College London", country: "UK", flag: "🇬🇧", img: "https://4.bp.blogspot.com/-QapKqx0MIIY/UcV2uroliWI/AAAAAAAAABU/So7ovIyRJwU/s1600/Imperial-College-London.jpg", degrees: "Engineering, CS, Medicine", fees: "£31k/year", living: "£1,400/month", rank: "#3 UK" },
        { name: "University College London", country: "UK", flag: "🇬🇧", img: "https://tse1.mm.bing.net/th/id/OIP.goqqLTqOal1ilC9LhKg6igHaFj?pid=Api&P=0&h=180", degrees: "Arts, Science, Law", fees: "£28k/year", living: "£1,300/month", rank: "#4 UK" },
        { name: "London School of Economics", country: "UK", flag: "🇬🇧", img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600", degrees: "Economics, Business, Finance", fees: "£32k/year", living: "£1,500/month", rank: "#5 UK" },
        { name: "University of Edinburgh", country: "UK", flag: "🇬🇧", img: "https://tse1.mm.bing.net/th/id/OIP.c55GPUKjc0IXId5X9lhDowHaEo?pid=Api&P=0&h=180", degrees: "Arts, Science, Informatics", fees: "£22k/year", living: "£1,200/month", rank: "#6 UK" },
        { name: "King's College London", country: "UK", flag: "🇬🇧", img: "https://tse3.mm.bing.net/th/id/OIP.OXmiwtozD8FBA6n0zHQ5qQHaDc?pid=Api&P=0&h=180", degrees: "Medicine, Law, Arts", fees: "£28k/year", living: "£1,400/month", rank: "#7 UK" },
        { name: "University of Manchester", country: "UK", flag: "🇬🇧", img: "https://tse3.mm.bing.net/th/id/OIP.c6S-rsJejtSKSZeBfF2QkQHaE8?pid=Api&P=0&h=180", degrees: "Engineering, CS, Business", fees: "£23k/year", living: "£1,200/month", rank: "#8 UK" },
        { name: "University of Bristol", country: "UK", flag: "🇬🇧", img: "https://cdn.oidigitalinstitute.com/wp-content/uploads/2023/04/AdobeStock_498150538-University-of-Bristol-2-scaled.jpeg", degrees: "Science, Arts, Engineering", fees: "£21k/year", living: "£1,100/month", rank: "#9 UK" },
        { name: "Durham University", country: "UK", flag: "🇬🇧", img: "https://tse3.mm.bing.net/th/id/OIP.J6yuUXoIgzwepqXp7YKyIQHaC7?pid=Api&P=0&h=180", degrees: "Business, Law, Science", fees: "£20k/year", living: "£1,100/month", rank: "#10 UK" }
    ],
    japan: [
        { name: "University of Tokyo", country: "Japan", flag: "🇯🇵", img: "https://tse2.mm.bing.net/th/id/OIP.8hW67eE2XgX68bArwoO-tAHaE8?pid=Api&P=0&h=180", degrees: "Robotics, Engineering, Science", fees: "¥535k/year", living: "¥100k/month", rank: "#1 Japan" },
        { name: "Kyoto University", country: "Japan", flag: "🇯🇵", img: "https://tse3.mm.bing.net/th/id/OIP.WliPdkTOhhg1L-T1YETO3AHaFj?pid=Api&P=0&h=180", degrees: "Engineering, Science, Arts", fees: "¥535k/year", living: "¥95k/month", rank: "#2 Japan" },
        { name: "Tokyo Institute of Technology", country: "Japan", flag: "🇯🇵", img: "https://tse2.mm.bing.net/th/id/OIP.CsjtkaUmmVJ3RoeJyo2ikwAAAA?pid=Api&P=0&h=180", degrees: "Engineering, CS, Physics", fees: "¥635k/year", living: "¥100k/month", rank: "#3 Japan" },
        { name: "Osaka University", country: "Japan", flag: "🇯🇵", img: "https://www.oilogy.org/wp-content/uploads/2022/10/Osaka_City_University_Main_Building_20190818-1-1536x1024.jpg", degrees: "Medicine, CS, Engineering", fees: "¥535k/year", living: "¥90k/month", rank: "#4 Japan" },
        { name: "Tohoku University", country: "Japan", flag: "🇯🇵", img: "https://tse3.mm.bing.net/th/id/OIP.YhMQe9CDpsvDnH_Ty_CEZwHaDn?pid=Api&P=0&h=180", degrees: "Science, Engineering, AI", fees: "¥535k/year", living: "¥90k/month", rank: "#5 Japan" },
        { name: "Nagoya University", country: "Japan", flag: "🇯🇵", img: "https://tse2.mm.bing.net/th/id/OIP.mBiVoOaxE8Sy-K_3uPCaZwHaE7?pid=Api&P=0&h=180", degrees: "Law, Science, Economics", fees: "¥535k/year", living: "¥88k/month", rank: "#6 Japan" },
        { name: "Hokkaido University", country: "Japan", flag: "🇯🇵", img: "https://tse3.mm.bing.net/th/id/OIP.R7QNxUnuO2rVKq24fK74igHaEK?pid=Api&P=0&h=180", degrees: "Science, Agriculture, AI", fees: "¥535k/year", living: "¥92k/month", rank: "#7 Japan" },
        { name: "Waseda University", country: "Japan", flag: "🇯🇵", img: "https://tse2.mm.bing.net/th/id/OIP.TnmVKu7Umr3D1X_VnTNn5AHaE8?pid=Api&P=0&h=180", degrees: "Business, Arts, Engineering", fees: "¥800k/year", living: "¥95k/month", rank: "Top 5 Private" },
        { name: "Keio University", country: "Japan", flag: "🇯🇵", img: "https://tse2.mm.bing.net/th/id/OIP.RgKMNRFrm44IlJS7Ppoh1QHaE7?pid=Api&P=0&h=180", degrees: "Business, CS, Economics", fees: "¥800k/year", living: "¥95k/month", rank: "Top 5 Private" },
        { name: "Ritsumeikan University", country: "Japan", flag: "🇯🇵", img: "https://tse1.mm.bing.net/th/id/OIP.Hnra4uEeYsMfXNE4NCbL4wHaE8?pid=Api&P=0&h=180", degrees: "Engineering, Arts, Policy", fees: "¥750k/year", living: "¥90k/month", rank: "Top 10 Private" }
    ],
    australia: [
        { name: "University of Melbourne", country: "Australia", flag: "🇦🇺", img: "https://www.scholarshipsads.com/files/2019/02/University-of-Melbourne.jpg", degrees: "Healthcare, Business, Law", fees: "AUD 40k/year", living: "AUD 2,000/month", rank: "#1 Australia" },
        { name: "University of Sydney", country: "Australia", flag: "🇦🇺", img: "https://farm8.staticflickr.com/7037/6920160127_1b4d923694_z.jpg", degrees: "Business, Engineering, Medicine", fees: "AUD 42k/year", living: "AUD 2,000/month", rank: "#2 Australia" },
        { name: "Australian National University", country: "Australia", flag: "🇦🇺", img: "https://i.pinimg.com/originals/1e/fb/a3/1efba32808dbfe4a1534fbca70880588.jpg", degrees: "Science, Politics, Law", fees: "AUD 39k/year", living: "AUD 1,800/month", rank: "#3 Australia" },
        { name: "University of Queensland", country: "Australia", flag: "🇦🇺", img: "https://tse2.mm.bing.net/th/id/OIP.uYQYSi-lk4HtMK4fPQ-GOQHaE8?pid=Api&P=0&h=180", degrees: "Science, Engineering, Health", fees: "AUD 38k/year", living: "AUD 1,900/month", rank: "#4 Australia" },
        { name: "Monash University", country: "Australia", flag: "🇦🇺", img: "https://tse1.mm.bing.net/th/id/OIP.-6j5ZxfQhxRoyi0rHbVq5QHaEK?pid=Api&P=0&h=180", degrees: "Medicine, Business, CS", fees: "AUD 42k/year", living: "AUD 2,000/month", rank: "#5 Australia" },
        { name: "University of Western Australia", country: "Australia", flag: "🇦🇺", img: "https://tse2.mm.bing.net/th/id/OIP.-2C-dEAnU77JADX_Uy5Y6gHaEv?pid=Api&P=0&h=180", degrees: "Engineering, Law, Science", fees: "AUD 37k/year", living: "AUD 1,800/month", rank: "#6 Australia" },
        { name: "University of Adelaide", country: "Australia", flag: "🇦🇺", img: "https://tse1.mm.bing.net/th/id/OIP.Eap8s-QJmJgg0ltmu_tZcwHaFj?pid=Api&P=0&h=180", degrees: "Arts, Science, Engineering", fees: "AUD 35k/year", living: "AUD 1,700/month", rank: "#7 Australia" },
        { name: "University of Newcastle", country: "Australia", flag: "🇦🇺", img: "https://keystoneacademic-res.cloudinary.com/image/upload/element/19/191018_ScreenShot2023-02-24at10.08.27AM.png", degrees: "Engineering, CS, Health", fees: "AUD 34k/year", living: "AUD 1,700/month", rank: "#8 Australia" },
        { name: "Queensland Uni of Technology", country: "Australia", flag: "🇦🇺", img: "https://tse3.mm.bing.net/th/id/OIP.f7eJAjcU8Z_p7wDx2v_lyAHaE7?pid=Api&P=0&h=180", degrees: "Business, Design, IT", fees: "AUD 36k/year", living: "AUD 1,800/month", rank: "#9 Australia" },
        { name: "Deakin University", country: "Australia", flag: "🇦🇺", img: "https://tse2.mm.bing.net/th?id=OIF.8Jr%2bZpS5AjNDcdbgrCZgZQ&pid=Api&P=0&h=180", degrees: "CS, Health Sciences, Business", fees: "AUD 33k/year", living: "AUD 1,700/month", rank: "#10 Australia" }
    ],
    canada: [
        { name: "University of Toronto", country: "Canada", flag: "🇨🇦", img: "https://tse4.mm.bing.net/th/id/OIP.k45b2vTdXUsoVh0L2QNjAgHaEo?pid=Api&P=0&h=180", degrees: "Engineering, Medicine, Arts", fees: "CAD 35k–65k/year", living: "CAD 1,200/month", rank: "#1 Canada" },
        { name: "McGill University", country: "Canada", flag: "🇨🇦", img: "https://tse4.mm.bing.net/th/id/OIP.qTjpEl4iB-dZrynTP4pV2gHaE1?pid=Api&P=0&h=180", degrees: "Science, CS, Medicine", fees: "CAD 33k–55k/year", living: "CAD 1,100/month", rank: "#2 Canada" },
        { name: "University of British Columbia", country: "Canada", flag: "🇨🇦", img: "https://images.shiksha.com/mediadata/images/1533551492phpLKGGFI_g.jpg", degrees: "Law, Medicine, Engineering", fees: "CAD 30k–50k/year", living: "CAD 1,300/month", rank: "#3 Canada" },
        { name: "McMaster University", country: "Canada", flag: "🇨🇦", img: "https://tse4.mm.bing.net/th/id/OIP.LvMa_ykhEFQiYiCpM09CIQHaE7?pid=Api&P=0&h=180", degrees: "Engineering, Health Sciences", fees: "CAD 30k–45k/year", living: "CAD 1,100/month", rank: "#4 Canada" },
        { name: "University of Alberta", country: "Canada", flag: "🇨🇦", img: "https://tse3.mm.bing.net/th/id/OIP.i4O65LRxXayUCQQlp9AkuwHaCr?pid=Api&P=0&h=180", degrees: "Science, Business, Engineering", fees: "CAD 21k–32k/year", living: "CAD 1,000/month", rank: "#5 Canada" },
        { name: "University of Waterloo", country: "Canada", flag: "🇨🇦", img: "https://tse2.mm.bing.net/th/id/OIP.1VgM6lVod4kTY_socPm20wHaFF?pid=Api&P=0&h=180", degrees: "CS, Engineering, Math", fees: "CAD 28k–42k/year", living: "CAD 1,000/month", rank: "#6 Canada" },
        { name: "Simon Fraser University", country: "Canada", flag: "🇨🇦", img: "https://tse3.mm.bing.net/th/id/OIP.Typ2Ht9CT-ADopNKK1xlzQHaFc?pid=Api&P=0&h=180", degrees: "Engineering, CS, Business", fees: "CAD 27k–40k/year", living: "CAD 1,100/month", rank: "#7 Canada" },
        { name: "Queen's University", country: "Canada", flag: "🇨🇦", img: "https://tse2.mm.bing.net/th/id/OIF.RV4DwyRF8HxgUir7ltmTCA?pid=Api&P=0&h=180", degrees: "Law, Arts, Engineering", fees: "CAD 25k–38k/year", living: "CAD 1,000/month", rank: "#8 Canada" },
        { name: "University of Ottawa", country: "Canada", flag: "🇨🇦", img: "https://tse1.mm.bing.net/th/id/OIP.PlZ5yi5ANjRjYIEgYNyQvAHaE7?pid=Api&P=0&h=180", degrees: "Business, Engineering, Law", fees: "CAD 28k–37k/year", living: "CAD 1,100/month", rank: "#9 Canada" },
        { name: "Dalhousie University", country: "Canada", flag: "🇨🇦", img: "https://tse4.mm.bing.net/th/id/OIP.Blrd5orPPpPZTBI1ShXyaQHaEK?pid=Api&P=0&h=180", degrees: "Business, Arts, Health", fees: "CAD 23k–35k/year", living: "CAD 950/month", rank: "#10 Canada" }
    ],
    germany: [
        { name: "Technical Univ. of Munich", country: "Germany", flag: "🇩🇪", img: "https://c8.alamy.com/comp/2HF85K2/technical-university-munich-facade-entrance-2HF85K2.jpg", degrees: "Engineering, CS, Natural Sciences", fees: "€0–€6k/year", living: "€900–€1,200/month", rank: "#1 Germany" },
        { name: "Ludwig Maximilian Univ. Munich", country: "Germany", flag: "🇩🇪", img: "https://static.yocket.in/images/universities/backgrounds/ludwig-maximilian-university-of-munich-min.jpg", degrees: "Science, Humanities, Medicine", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#2 Germany" },
        { name: "Heidelberg University", country: "Germany", flag: "🇩🇪", img: "https://4.bp.blogspot.com/-vtlVUdqEpjQ/Vxtkr4MgABI/AAAAAAAAAOk/JkU2KCes54krWql28qHFbsR1GrD83yweQCLcB/s1600/Heidelberg_Universit%25C3%25A4tsbibliothek_2003.jpg", degrees: "Medicine, Science, Law", fees: "€0–€3k/year", living: "€900–€1,200/month", rank: "#3 Germany" },
        { name: "Free University of Berlin", country: "Germany", flag: "🇩🇪", img: "https://tse3.mm.bing.net/th/id/OIP.u2CTSjiEmDleQIVzoSrKJwHaFj?pid=Api&P=0&h=180", degrees: "Arts, Social Sciences, Law", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#4 Germany" },
        { name: "RWTH Aachen University", country: "Germany", flag: "🇩🇪", img: "https://oia.ugm.ac.id/wp-content/uploads/sites/326/2021/02/RWTH-Aachen-University-Featured-Image.png", degrees: "Engineering, Science, CS", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#5 Germany" },
        { name: "Humboldt University of Berlin", country: "Germany", flag: "🇩🇪", img: "https://tse4.mm.bing.net/th/id/OIP.7S3xvZLQIh0K24J6tQ9ZfwHaE0?pid=Api&P=0&h=180", degrees: "Arts, Science, Philosophy", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#6 Germany" },
        { name: "Technical University Berlin", country: "Germany", flag: "🇩🇪", img: "https://tse2.mm.bing.net/th/id/OIP.kc1NdE-N6vtdUtQ3ndkBZwHaEK?pid=Api&P=0&h=180", degrees: "Engineering, Technology, CS", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#7 Germany" },
        { name: "University of Freiburg", country: "Germany", flag: "🇩🇪", img: "https://tse3.mm.bing.net/th/id/OIP.xPFSTfH3zmd8idPeJieLBAHaFc?pid=Api&P=0&h=180", degrees: "Science, Environment, Medicine", fees: "€0–€3k/year", living: "€900–€1,200/month", rank: "#8 Germany" },
        { name: "University of Hamburg", country: "Germany", flag: "🇩🇪", img: "https://tse1.mm.bing.net/th/id/OIP.iySngyCOrm-JKeNrFx8QnQHaEK?pid=Api&P=0&h=180", degrees: "Science, Law, Economics", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#9 Germany" },
        { name: "Karlsruhe Institute of Tech", country: "Germany", flag: "🇩🇪", img: "https://tse4.mm.bing.net/th/id/OIP.YUVKTE0Om1BSrphPA1NLOgHaDt?pid=Api&P=0&h=180", degrees: "Engineering, CS, Physics", fees: "€0–€350/year", living: "€900–€1,200/month", rank: "#10 Germany" }
    ]
};

// ─── FAVORITES ──────────────────────────────────────────────────────────────
function getFavorites() {
    return JSON.parse(localStorage.getItem("ct_favorites") || "[]");
}
function toggleFavorite(name) {
    let favs = getFavorites();
    const idx = favs.indexOf(name);
    if (idx === -1) { favs.push(name); } else { favs.splice(idx, 1); }
    localStorage.setItem("ct_favorites", JSON.stringify(favs));
    updateFavoritesBar();
    return idx === -1;
}
function isFavorite(name) { return getFavorites().includes(name); }

function updateFavoritesBar() {
    const bar = document.getElementById("favoritesBar");
    if (!bar) return;
    const count = getFavorites().length;
    if (count > 0) {
        bar.classList.add("show");
        bar.querySelector(".fav-count").textContent = count;
    } else {
        bar.classList.remove("show");
    }
}

function showFavorites() {
    const favs = getFavorites();
    if (favs.length === 0) return;
    let allUnis = [];
    Object.values(universityData).forEach(arr => allUnis = allUnis.concat(arr));
    const favUnis = allUnis.filter(u => favs.includes(u.name));

    const content = document.getElementById("content");
    const title = document.getElementById("pageTitle");
    if (!content || !title) return;

    title.textContent = `My Saved Universities (${favUnis.length})`;
    if (favUnis.length === 0) {
        content.innerHTML = `<div class="col-12"><div class="no-results"><div class="icon">🔖</div><h5>No saved universities yet</h5><p>Click the heart icon on any university card to save it.</p></div></div>`;
    } else {
        content.innerHTML = favUnis.map(u => createCard(u)).join("");
        attachFavButtons();
    }
    document.querySelector(".filter-tab.active")?.classList.remove("active");
}

// ─── SEARCH (Homepage) ───────────────────────────────────────────────────────
function searchCountry(e) {
    e.preventDefault();
    const input = document.getElementById("searchInput");
    if (!input) return;
    const val = input.value.toLowerCase().trim();
    const valid = Object.keys(universityData);
    if (valid.includes(val)) {
        window.location.href = `all-universities.html?country=${val}`;
    } else if (val === "") {
        window.location.href = "all-universities.html";
    } else {
        if (typeof showToast === 'function') {
            showToast("Try: USA, UK, India, Japan, Australia, Canada, Germany", "error");
        } else {
            alert("Available: USA, UK, India, Japan, Australia, Canada, Germany");
        }
    }
}

// ─── RENDER UNIVERSITIES ─────────────────────────────────────────────────────
let currentFilter = "all";
let currentSearch = "";

function renderUniversities() {
    const content = document.getElementById("content");
    const title = document.getElementById("pageTitle");
    if (!content) return;

    const params = new URLSearchParams(window.location.search);
    const country = params.get("country");

    if (country && universityData[country]) {
        currentFilter = country;
        document.querySelectorAll(".filter-tab").forEach(t => {
            t.classList.toggle("active", t.dataset.country === country);
        });
        title && (title.textContent = `Universities in ${country.charAt(0).toUpperCase() + country.slice(1)}`);
    } else {
        title && (title.textContent = "All Top Universities");
    }

    filterAndRender();
}

function filterAndRender() {
    const content = document.getElementById("content");
    if (!content) return;

    let unis = [];
    if (currentFilter === "all") {
        Object.keys(universityData).forEach(key => {
            universityData[key].forEach(u => unis.push({ ...u, countryKey: key }));
        });
    } else if (currentFilter === "favorites") {
        showFavorites();
        return;
    } else {
        (universityData[currentFilter] || []).forEach(u => unis.push({ ...u, countryKey: currentFilter }));
    }

    if (currentSearch) {
        const q = currentSearch.toLowerCase();
        unis = unis.filter(u =>
            u.name.toLowerCase().includes(q) ||
            u.degrees.toLowerCase().includes(q) ||
            u.country.toLowerCase().includes(q)
        );
    }

    const resultsCount = document.getElementById("resultsCount");
    if (resultsCount) resultsCount.innerHTML = `Showing <span>${unis.length}</span> universities`;

    if (unis.length === 0) {
        content.innerHTML = `
            <div class="col-12">
                <div class="no-results">
                    <div class="icon">...</div>
                    <h5>No universities found</h5>
                    <p>Try a different search term or change the filter.</p>
                    <button class="btn-primary-custom mt-3" onclick="clearSearch()" style="padding:10px 24px; font-size:.9rem;">Clear Search</button>
                </div>
            </div>`;
        return;
    }

    content.innerHTML = unis.map((u, i) => createCard(u, i)).join("");
    attachFavButtons();

    // Animate cards in
    document.querySelectorAll(".uni-card-wrap").forEach((el, i) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        setTimeout(() => {
            el.style.transition = "opacity .4s ease, transform .4s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, i * 40);
    });
}

function clearSearch() {
    currentSearch = "";
    const inp = document.getElementById("uniSearch");
    if (inp) inp.value = "";
    filterAndRender();
}

function createCard(u, idx) {
    const fav = isFavorite(u.name);
    const safeData = encodeURIComponent(JSON.stringify(u));
    return `
    <div class="col-lg-4 col-md-6 uni-card-wrap">
        <div class="uni-card h-100" style="cursor:pointer;">
            <div style="position:relative; overflow:hidden;">
                <img src="${u.img}" alt="${u.name}" onclick="openDetails('${safeData}')" loading="lazy">
                <div class="country-badge">${u.flag} ${u.country}</div>
                <button class="fav-btn ${fav ? 'active' : ''}" data-name="${u.name}" title="Save to favorites">
                    <i class="${fav ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="card-body" onclick="openDetails('${safeData}')">
                <h5>${u.name}</h5>
                <div class="meta"><i class="fas fa-graduation-cap"></i> ${u.degrees}</div>
                <div class="meta"><i class="fas fa-tag"></i> ${u.fees}</div>
                <div class="meta"><i class="fas fa-home"></i> ${u.living}</div>
                ${u.rank ? `<div class="meta" style="margin-top:8px;"><span style="background:rgba(201,168,76,.12);color:#c9a84c;padding:3px 10px;border-radius:20px;font-size:.75rem;font-weight:600;">${u.rank}</span></div>` : ''}
            </div>
        </div>
    </div>`;
}

function attachFavButtons() {
    document.querySelectorAll(".fav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const name = btn.dataset.name;
            const added = toggleFavorite(name);
            const icon = btn.querySelector("i");
            if (added) {
                btn.classList.add("active");
                icon.className = "fas fa-heart";
            } else {
                btn.classList.remove("active");
                icon.className = "far fa-heart";
            }
        });
    });
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
function openDetails(dataStr) {
    const u = JSON.parse(decodeURIComponent(dataStr));
    const modal = document.getElementById("uniModal");
    if (!modal) return;

    document.getElementById("modalTitle").textContent = `${u.flag || ''} ${u.name}`;
    document.getElementById("modalBody").innerHTML = `
        <img src="${u.img}" class="modal-img" alt="${u.name}">
        <ul class="modal-info-list">
            <li><i class="fas fa-map-marker-alt"></i> <strong>Country</strong> ${u.country}</li>
            <li><i class="fas fa-graduation-cap"></i> <strong>Degrees</strong> ${u.degrees}</li>
            <li><i class="fas fa-coins"></i> <strong>Tuition</strong> ${u.fees}</li>
            <li><i class="fas fa-home"></i> <strong>Living Cost</strong> ${u.living}</li>
            ${u.rank ? `<li><i class="fas fa-trophy"></i> <strong>Ranking</strong> ${u.rank}</li>` : ''}
        </ul>
        <div class="modal-note">
            <i class="fas fa-info-circle"></i>
            <span>Excellent global exposure and placement opportunities. Check the official website for latest admission requirements.</span>
        </div>
    `;
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

// ─── FILTER TABS ─────────────────────────────────────────────────────────────
function initFilterTabs() {
    const tabs = document.querySelectorAll(".filter-tab");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentFilter = tab.dataset.country || "all";

            const title = document.getElementById("pageTitle");
            if (title) {
                title.textContent = currentFilter === "all" ? "All Top Universities"
                    : currentFilter === "favorites" ? "Saved Universities"
                    : `Universities in ${currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)}`;
            }
            filterAndRender();
        });
    });

    const searchInput = document.getElementById("uniSearch");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = e.target.value.trim();
            filterAndRender();
        });
    }
}

// ─── COUNTER ANIMATION ───────────────────────────────────────────────────────
function animateCounters() {
    document.querySelectorAll(".count-up").forEach(el => {
        const target = parseInt(el.dataset.target || el.textContent);
        const suffix = el.dataset.suffix || "";
        let start = 0;
        const duration = 1800;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { start = target; clearInterval(timer); }
            el.textContent = Math.floor(start) + suffix;
        }, 16);
    });
}

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                if (entry.target.classList.contains("stats-section")) {
                    animateCounters();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right").forEach(el => observer.observe(el));
    const statsSection = document.querySelector(".stats-section");
    if (statsSection) observer.observe(statsSection);
}

// ─── INIT ────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    renderUniversities();
    initFilterTabs();
    initScrollAnimations();
    updateFavoritesBar();
});