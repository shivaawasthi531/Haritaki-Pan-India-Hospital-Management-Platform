<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=240&color=0:11998e,50:38ef7d,100:0f2027&text=HARITAKI&fontSize=72&fontColor=ffffff&fontAlignY=38&animation=twinkling&desc=Pan-India%20Hospital%20Management%20Platform&descSize=20&descAlignY=60&stroke=ffffff&strokeWidth=1" alt="Haritaki banner"/>

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=38EF7D&center=true&vCenter=true&width=700&lines=Find+hospitals+across+India+%F0%9F%8F%A5;Explore+medicine+information+%F0%9F%92%8A;Manage+medicine+reminders+%E2%8F%B0;Ayushman+Bharat+ready+%F0%9F%87%AE%F0%9F%87%B3" alt="Typing animation"/>
</a>

<br/>

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-hari--taki--deploy.vercel.app-11998e?style=for-the-badge&logo=vercel&logoColor=white)](https://hari-taki-deploy.vercel.app/)
![Status](https://img.shields.io/badge/Status-Live-38ef7d?style=for-the-badge&logo=statuspage&logoColor=black)
![Made in India](https://img.shields.io/badge/Made_in-India_🇮🇳-FF9933?style=for-the-badge)

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

## 🌿 About

**Haritaki** is a pan-India healthcare discovery platform that brings hospitals, medicine info, and medicine reminders into one clean, fast experience.

<div align="center">

| 🏥 **Discover** | 💊 **Explore** | ⏰ **Remind** |
|:---:|:---:|:---:|
| Hospitals by city & specialty | Medicine information | Never miss a dose |

</div>

---

## ✨ Features

- 🔍 **Smart Search** — Browse and filter hospitals by city and specialty
- 🛏️ **Live Capacity View** — Bed capacity and ICU seats at a glance
- 🆓 **Ayushman Bharat Support** — See which hospitals are Ayushman-enabled
- ⭐ **Ratings & Facilities** — Compare hospitals before you decide
- 📞 **Instant Contact** — Phone and address details, one tap away
- 💊 **Medicine Info** — Explore medicine details
- ⏰ **Medicine Reminders** — Track and manage your medicines

---

## 🧊 Architecture

```text
                 ┌──────────────────────────────┐
                 │   🌐  FRONTEND (Vercel)       │
                 │   Search • Filters • Care     │
                 └──────────────┬───────────────┘
                                │  REST API
                 ┌──────────────▼───────────────┐
                 │   ⚙️  API LAYER               │
                 └──────────────┬───────────────┘
                                │
                 ┌──────────────▼───────────────┐
                 │   🍃  MONGODB                 │
                 │   Hospitals • Medicines       │
                 └──────────────────────────────┘
```

---

## 🗂️ Hospital Data Model

| Field | Description |
|---|---|
| `id` | Unique hospital ID |
| `name` | Hospital name |
| `city` | City |
| `bed_capacity` | Total beds |
| `icu_seats` | ICU seats available |
| `ayushman_enabled` | Ayushman Bharat support |
| `facilities` | Available facilities |
| `rating` | User rating |
| `contact` | Phone / contact |
| `address` | Full address |

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/shivaawasthi531/<repo-name>.git

# Go to the project
cd <repo-name>

# Install dependencies
npm install

# Run locally
npm run dev
```

---

## 🌐 Live

👉 **[hari-taki-deploy.vercel.app](https://hari-taki-deploy.vercel.app/)**

---

## 👨‍💻 Author

<div align="center">

**Shiva Awasthi** — Founder, [Rudraksh Solutionz](https://rudrakshsolutionz.com)

[![GitHub](https://img.shields.io/badge/GitHub-shivaawasthi531-181717?style=for-the-badge&logo=github)](https://github.com/shivaawasthi531)
[![Portfolio](https://img.shields.io/badge/Portfolio-rudrakshsolutionz.com-11998e?style=for-the-badge&logo=googlechrome&logoColor=white)](https://rudrakshsolutionz.com)

⭐ **Star this repo if you found it useful!**

<img src="https://capsule-render.vercel.app/api?type=waving&height=120&color=0:0f2027,50:38ef7d,100:11998e&section=footer" alt="footer"/>

</div>