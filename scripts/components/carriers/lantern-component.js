// Lantern unpublished 1 Dec 2026. New cases are closed.
// The script tag and modal on benefits.html are commented out, so this
// component is not loaded. Leave this file in place and restore those
// comments to show Lantern again. Service was scheduled through February 2027.
class LanternBenefits extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /*html*/ `
      <div class="heading-and-element-flexbox">
        <h2 class="display-4">SurgeryPlus is now Lantern</h2>
        <a href="https://surgeryplus.com/" target="_blank" title="Visit carrier website">
          <img src="images/lantern_logo.png" style="max-height: 100px; max-width: 100%; width: auto; height: auto; padding: 8px"
            alt="Lantern (SurgeryPlus rebrand) logo" class="my-4 mx-3" />
        </a>
      </div>
      <p class="text-danger bold ms-4">Service ending February 2027</p>
      <ul class="content-list">
        <h4 class="mt-4 mb-3">2025 Open Enrollment Presentations</h4>
        <li>
          <i class="bx bxs-file-pdf"></i>
          <a href="/pdfs/Open_Switch_Enrollment_fPY2025/Surgery_Plus/SurgeryPlus Overview l NMPSIA_2024.8.22vf2.pdf"
            target="_blank">Open/Switch Enrollment
            Slideshow Presentation</a>
        </li>
        <li>
          <i class="bx bxs-movie-play"></i>
          <a href="/pdfs/Open_Switch_Enrollment_fPY2025/Surgery_Plus/Recording of SurgeryPlus Overview.mp4"
            target="_blank">Open/Switch Enrollment Recorded
            Presentation</a>
        </li>
      </ul>
    `;
  }
}

customElements.define("lantern-info", LanternBenefits);
