import "./GuideMenu.css";


export default function GuideMenu() {
  return (
    <div className="guide-container">
      <h2 className="guide-title">City Guide</h2>

      <div className="guide-list">
        <GuideItem
          emoji="🏢"
          title="Main Building"
          description="Introduction & Welcome Note"
        />

        <GuideItem
          emoji="☕"
          title="Cafe Shop"
          description="Skills & Tech Stack"
        />

        <GuideItem
          emoji="🏗️"
          title="Building 1"
          description="Work Experience"
        />

        <GuideItem
          emoji="🏬"
          title="Building 2"
          description="Projects"
        />

        <GuideItem
          emoji="🎓"
          title="Building 3"
          description="Education"
        />

        <GuideItem
          emoji="🏆"
          title="Building 4"
          description="Achievements"
        />

        <GuideItem
          emoji="📬"
          title="Building 5"
          description="Contact Details"
        />
      </div>
    </div>
  );
}

function GuideItem({ emoji, title, description }) {
  return (
    <div className="guide-item">
      <div className="guide-emoji">{emoji}</div>
      <div className="guide-text">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}
