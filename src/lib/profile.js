export const PROFILE = {
  name: "Deepesh Singh",
  title: "AI Engineer · Forward Deployed Engineer",
  roles: ["AI Engineer", "Forward Deployed Engineer", "AI Systems Builder"],
  education: "B.Tech, Robotics & Automation Engineering · third year",
  location: "India",
  // Keep this sentence accurate. Remove or edit it when your search status changes.
  availability: "Open to AI Engineering & FDE internships for 2027",
  linkedin: "https://www.linkedin.com/in/contactdeepesh",
  email: "mr.deepesh.singh00@gmail.com",
  github: "https://github.com/singhdeepesh20",
  // public/resume.pdf is currently a placeholder. Replace it with the real PDF,
  // then set this to "/resume.pdf" to show "Download résumé" across the site.
  resume: null,
};

export const resumeLink = () =>
  PROFILE.resume
    ? { href: PROFILE.resume, label: "Download résumé", download: true }
    : { href: `mailto:${PROFILE.email}?subject=R%C3%A9sum%C3%A9%20request`, label: "Request résumé", download: false };
