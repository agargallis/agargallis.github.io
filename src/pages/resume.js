import "../styles.css";
import {
  renderBackdrop,
  renderHeader,
  renderProjectsSection,
  renderCertificationsSection,
  renderContributionsSection,
  renderLanguagesSection,
  renderEducationSection,
  renderFooter,
  renderBackToTopButton,
  initNavigationTitleHints,
  initAnimations,
} from "../render";

const app = document.querySelector("#app");

app.innerHTML = `
  ${renderBackdrop()}
  ${renderHeader()}
  <main>
    ${renderEducationSection()}
    ${renderLanguagesSection()}
    ${renderCertificationsSection()}
    ${renderProjectsSection()}
    ${renderContributionsSection()}
  </main>
  ${renderFooter()}
  ${renderBackToTopButton()}
`;

initNavigationTitleHints();
initAnimations();
