class ActiveProcurements extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /*html*/ `
      <div class="heading-and-element-flexbox">
        <h2 class="display-4">Active Procurements</h2>
        <img src="images/nmpsia_logo_2024.png" alt="NMPSIA logo" />
      </div>
      <hr />
      <div class="table-responsive-wrapper">
         <table class="table table-bordered">
          <caption class="visually-hidden">Active NMPSIA procurement solicitations with due dates and descriptions</caption>
          <thead>
            <tr class="table-heading">
              <th scope="col">Due Date</th>
              <th scope="col">Solicitation Reference</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/RFP 342-2027-03 Workers’ Compensation Third-Party Dedicated Claims Administration Services Questions and Answers.docx" target="_blank">RFP# 342-2027-03 Workers' Compensation Third-Party Claims Administration Services - Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>12/10/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/NMPSIA - WC - RFP - Open Claims post.xlsx" target="_blank">RFP# 342-2027-03 Workers' Compensation Third-Party Claims Administration Services - Open Claims</a>
            </td>
          </tr>
          <tr>
            <td>12/10/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/NMPSIA - WC - RFP - All Claims 5 years post.xlsx" target="_blank">RFP# 342-2027-03 Workers' Compensation Third-Party Claims Administration Services - All Claims (Last 5 Years)</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2027-08</td>
            <td>
              <a href="/docs/Questions and answers for RFP 342-2027-08 PL.docx" target="_blank">RFP# 342-2027-08 Property and Liability Claims Administration Services - Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>12/10/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/Workers_Compensation_Third-Party_Dedicated_Claims_Administration_Services_Amendment_1.pdf" target="_blank">Amendment #1 - Workers' Compensation Third-Party Claims Administration Services</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2027-07</td>
            <td>
              <a href="/docs/Questions_and_Responses_to_RFP_342-2027-07_ARS.docx" target="_blank">RFP# 342-2027-07 Anonymous Reporting System - Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2027-02</td>
            <td>
              <a href="/docs/Questions_and_Responses_for_RFP_342-2027-02_Driving.docx" target="_blank">RFP# 342-2027-02 Driving Record Information, Retrieval and Dissemination Services - Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>12/16/2026</td>
            <td>RFP# 342-2027-08</td>
            <td>
              <a href="/docs/Property_and_Liability_Claims_Administration_Services_RFP_No_342_2027_08.pdf" target="_blank">Request for Proposal (RFP) for Professional Services: Property and Liability Claims Administration Services</a>
            </td>
          </tr>
          <tr>
            <td>12/16/2026</td>
            <td>RFP# 342-2027-08</td>
            <td>
              <a href="/docs/Legal_Advertisement_342_2027_08.pdf" target="_blank">Notice of Request for Proposal (RFP) for Professional Services: Property and Liability Claims Administration Services</a>
            </td>
          </tr>
          <tr>
            <td>12/09/2026</td>
            <td>RFP# 342-2027-07</td>
            <td>
              <a href="/docs/Anonymous_Reporting_System_POST.pdf" target="_blank">Request for Proposal (RFP) for Professional Services: Anonymous Reporting System</a>
            </td>
          </tr>
          <tr>
            <td>12/09/2026</td>
            <td>RFP# 342-2027-07</td>
            <td>
              <a href="/docs/Legal_Advertisement_anonymous_reporting.pdf" target="_blank">Notice of Request for Proposal (RFP) for Professional Services: Anonymous Reporting System</a>
            </td>
          </tr>
          <tr>
            <td>12/09/2026</td>
            <td>RFP# 342-2027-02</td>
            <td>
              <a href="/docs/Driving_Record_Information_Retrieval_and_Dissemination_Services_POST.pdf" target="_blank">Request for Proposal (RFP) for Professional Services: Driving Record Information, Retrieval and Dissemination Services</a>
            </td>
          </tr>
          <tr>
            <td>12/09/2026</td>
            <td>RFP# 342-2027-02</td>
            <td>
              <a href="/docs/Legal_Advertisement_DRIVING_RECORD_INFORMATION,_RETRIEVAL_AND_DESSEMINATION.pdf" target="_blank">Notice of Request for Proposal (RFP) for Professional Services: Driving Record Information, Retrieval and Dissemination Services</a>
            </td>
          </tr>
          <tr>
            <td>12/10/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/Workers_Compensation_ThirdParty_Dedicated_Claims_Administration_Services_Reissue.pdf" target="_blank">Request for Proposals (RFP): Workers' Compensation Third-Party Claims Administration Services</a>
            </td>
          </tr>
          <tr>
            <td>12/10/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/Legal_Advertisement_Reissue.pdf" target="_blank">Notice of RFP for Professional Services: Workers' Compensation Third-Party Claims Administration Services</a>
            </td>
          </tr>
          <tr>
            <td>11/12/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/Amendment1_Workers_Compensation_ThirdParty_Dedicated_Claims_Administration_Services.pdf" target="_blank">Amendment #1 - Workers' Compensation Claims Auditing Services</a>
            </td>
          </tr>
          <tr>
            <td>11/12/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/Workers_Compensation_ThirdParty_Dedicated_Claims_Administration_Services_Final.pdf" target="_blank">Workers' Compensation Claims Auditing Services</a>
            </td>
          </tr>
          <tr>
            <td>11/12/2026</td>
            <td>RFP# 342-2027-03</td>
            <td>
              <a href="/docs/Legal Advertisement 342202703.pdf" target="_blank">Notice of RFP for Professional Services:
              Workers' Compensation Claims Admin Services</a>
            </td>
          </tr>
          <tr>
            <td>09/25/2026</td>
            <td>RFP# 342-2027-01</td>
            <td>
              <a href="/docs/Insurance_Broker_Consulting_Administrative_Services_and_Loss_Prevention_Services_A2.pdf" target="_blank">Amendment #2 - Insurance Broker, Consulting, Administration Services and Loss Prevention Services</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2027-01</td>
            <td>
              <a href="/docs/Questions_and_Answers_RFP_342-2027-01.pdf" target="_blank">RFP# 342-2027-01 Insurance Broker Consulting, Administrative Services and Loss Prevention Services - Questions and Answers</a>
            </td>
          </tr>
          <tr>
          <td>09/25/2026</td>
          <td>RFP# 342-2027-01</td>
          <td>
            <a href="/docs/Insurance_Broker_Consulting_Administrative_Services_and_Loss_Prevention_Services_Amendment_1_POST.pdf" target="_blank">Amendment #1 - Insurance Broker, Consulting, Administration Services and Loss Prevention Services</a>
          </td>
        </tr>
          <tr>
            <td>09/25/2026</td>
            <td>RFP# 342-2027-01</td>
            <td>
              <a href="/docs/Insurance_Broker_Consulting,_Administrative_Services_and_Loss_Prevention_Services_POST.pdf" target="_blank">RFP# 342-2027-01 Insurance Broker Consulting, Administrative Services and Loss Prevention Services</a>
            </td>
          </tr>
          <tr>
            <td>09/10/2026</td>
            <td>RFI</td>
            <td>
              <a href="/docs/RFI_for_PSIA_and_HCA_HB47_STUDY_WITH_LINK.pdf" target="_blank">RFI - Actuarial Study of NM Health Care Authority State Health Benefits and NMPSIA Health Benefits Consolidation Study</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFI</td>
            <td>
              <a href="/docs/Notice_of_RFI_Actuarial_Study_of_NM_HCA_SHB_PSIA_Consolidation.pdf" target="_blank">RFI - Actuarial Study of NM Health Care Authority State Health Benefits and NMPSIA Consolidation</a>
            </td>
          </tr>
          <tr>
            <td>08/11/2026</td>
            <td>RFP# 342-2027-04</td>
            <td>
              <a href="/docs/Benefits_Consultant_RFP_Questions_072826.docx" target="_blank">RFP# 342-2027-04 Benefits Consulting and Actuarial Services - Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>08/11/2026</td>
            <td>RFP# 342-2027-04</td>
            <td>
              <a href="/docs/RFP_342-2027-04_Benefits_Consulting_and_Actuarial_Services_Amendment_1.pdf" target="_blank">RFP# 342-2027-04 RFP: Benefits Consulting and Actuarial Services - Amendment #1</a>
            </td>
          </tr>
          <tr>
            <td>08/11/2026</td>
            <td>RFP# 342-2027-04</td>
            <td>
              <a href="/docs/RFP_342202604_Benefits_Consulting_and_Actuarial_Services_Final.pdf" target="_blank">RFP - Benefits Consulting and Actuarial Services</a>
            </td>
          </tr>
          <tr>
          <td>07/08/2026</td>
          <td>RFQ</td>
          <td>
            <a href="/docs/Life and LTD RFQ Project Manager -Final.pdf" target="_blank">RFQ - PROJECT MANAGER TO ADMINISTER THE LIFE AND LONG-TERM DISABILITY INSURANCE REQUEST FOR PROPOSALS</a>
          </td>
        </tr>
          <tr>
          <td>&mdash;</td>
          <td>RFP# 342-2026-03</td>
          <td>
            <a href="/docs/Questions and Answers 4-17.pdf" target="_blank">RFP# 342-2026-03 Property & Liability Workers' Compensation Claims Auditing Services - Questions and Answers</a>
          </td>
        </tr>
          <tr>
          <td>05/04/2026</td>
          <td>RFP# 342-2026-03</td>
          <td>
            <a href="/docs/PandL WC Claims Auditing Services RFP - Amendment_2.pdf" target="_blank">RFP# 342-2026-03 Property & Liability Workers' Compensation Claims Auditing Services - Amendment #2</a>
          </td>
        </tr>
          <tr>
          <td>05/04/2026</td>
          <td>RFP# 342-2026-03</td>
          <td>
            <a href="/docs/P_and_L_WC_Claims_Auditing_Services_RFP_Amendment_1.pdf" target="_blank">RFP# 342-2026-03 RFP Property Liability Workers' Compensation Claims Auditing Services - Amendment #1</a>
          </td>
        </tr>
          <tr>
          <td>04/30/2026</td>
          <td>RFP# 342-2026-03</td>
          <td>
            <a href="/docs/Property_Liability_Workers_Compensation_Claims_Auditing_Services_RFP_FINAL.pdf" target="_blank">RFP# 342-2026-03 RFP Property Liability Workers' Compensation Claims Auditing Services</a>
          </td>
        </tr>
          <tr>
          <td>&mdash;</td>
          <td>RFP# 342-2026-02</td>
          <td>
            <a href="/docs/342_2026_02_RFP_Workplace_Ergonomic_Training_and_Consulting_Services.pdf" target="_blank">RFP# 342-2026-02 RFP: Workplace Ergonomic Training and Consulting Services Q & A</a>
          </td>
        </tr>
        <tr>
          <td>03/03/2026</td>
          <td>RFP# 342-2026-02</td>
          <td>
            <a href="/docs/Legal_Advertisement_Workplace_Ergonomic_Training_and_Consulting_Services.pdf" target="_blank">Legal Advertisement - Workplace Ergonomic Training and Consulting Services</a>
          </td>
        </tr>
        <tr>
          <td>03/03/2026</td>
          <td>RFP# 342-2026-02</td>
          <td>
            <a href="/docs/Workplace_Ergonomic_RFP_FINAL.pdf" target="_blank">RFP# 342-2026-02 RFP: Workplace Ergonomic Training and Consulting Services</a>
          </td>
        </tr>
          <tr>
          <td>11/03/2025</td>
          <td>RFP# 342-2026-01</td>
          <td>
            <a href="https://nmpsia.com/docs/Amendment_3_11_4_2025.pdf" target="_blank">Pharmaceutical Benefit Management Services - Amendment #3.</a>
          </td>
        </tr> 

          <tr>
            <td>11/03/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/IBAC_PBM_RFP_QA_Responses_Second_Set_Completed.pdf" target="_blank">IBAC PBM RFP Q & A Responses to Cost Proposal</a>
            </td>
          </tr> 

          <tr>
            <td>11/03/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/NMPSIA-Pharm-Benefit-Management-Services-Amendment-2.pdf" target="_blank">Pharmaceutical Benefit Management Services - Amendment #2.</a>
            </td>
          </tr> 

          <tr>
            <td>11/03/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/Amendment_1_10102025.pdf" target="_blank">Pharmaceutical Benefit Management Services - Amendment #1</a>
            </td>
          </tr>

          <tr>
            <td>11/03/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/Appendix_D_Amended_PBM_RFP_Cost_Proposal_Response_Updated_10012025.xlsx" target="_blank">Appendix D - Amended PBM RFP Cost Proposal Response</a>
            </td>
          </tr>

          <tr>
            <td>11/03/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/Appendix D - PBM RFP Cost Proposal Response.xlsx" target="_blank">Appendix D - PBM RFP Cost Proposal Response</a>
            </td>
          </tr>

          <tr>
            <td>11/03/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/RFP%20342-2026-01%20IBAC%20Pharm.pdf" target="_blank">Pharmaceutical Benefits Management Services</a>
            </td>
          </tr>

          
          <tr>
            <td>10/10/2025</td>
            <td>RFP# 342-2026-01</td>
            <td>
              <a href="https://nmpsia.com/docs/IBAC_PBM_RFP_QA_Responses_10102025.pdf" target="_blank">IBAC PBM RFP Q & A Responses</a>
            </td>
          </tr> 

          <tr>
            <td>04/09/2025</td>
            <td>RFP# 342-2025-02</td>
            <td>
              <a href="https://nmpsia.com/docs/ibac_claims_integrity_audit_rfp_final.pdf" target="_blank">Benefits Claims Integrity Audit & Review Services</a>
            </td>
          </tr>
          
          <tr>
            <td>05/15/2025</td>
            <td>RFP# 342-2025-03</td>
            <td>
              <a href="/docs/IBAC_PBM_Consultant _Final_A3.pdf" target="_blank">Amendment #3 - Consultant for Pharmaceutical Benefit Management Services</a>
            </td>
          </tr>
          <tr>
            <td>05/15/2025</td>
            <td>RFP# 342-2025-03</td>
            <td>
              <a href="/docs/2025_0506_IBAC_PBM_Consultant_Questions_and_Answers_Final.pdf" target="_blank">IBAC Consultant for Pharmaceutical Benefit Management Services Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>05/15/2025</td>
            <td>RFP# 342-2025-03</td>
            <td>
              <a href="/docs/IBAC_PBM_Consultant_Cost_Form_Amended.pdf" target="_blank">Amendment #2 - Consultant for Pharmaceutical Benefit Management Services</a>
            </td>
          </tr>
          <tr>
            <td>05/15/2025</td>
            <td>RFP# 342-2025-03</td>
            <td>
              <a href="/docs/IBAC_PBM_Consultant_Email_Amended.pdf" target="_blank">Amendment #1 - Consultant for Pharmaceutical Benefit Management Services</a>
            </td>
          </tr>
          <tr>
            <td>05/15/2025</td>
            <td>RFP# 342-2025-03</td>
            <td>
              <a href="/docs/Legal Advertisement - PBM Consultant 2025.pdf" target="_blank">Legal Advertisement - PBM Consultant</a>
            </td>
          </tr>
          <tr>
            <td>05/15/2025</td>
            <td>RFP# 342-2025-03</td>
            <td>
              <a href="/docs/RFP 342-2025-03 Consultant for Pharmaceutical Benefit Management Services.pdf" target="_blank">Consultant for Pharmaceutical Benefit Management Services</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2025-01</td>
            <td>
              <a href="/docs/RFP_342_2025_01_School_Sexual_Misconduct_Trainng_Videos_Answers.pdf" target="_blank">School Sexual Misconduct Training Videos Questions and Answers</a>
            </td>
          </tr>
          <tr>
            <td>05/06/2025</td>
            <td>RFP# 342-2025-01</td>
            <td>
              <a href="/docs/Sexual_Misconduct_Training_Videos_FY_26_Final.pdf" target="_blank">School Sexual Misconduct Training Videos</a>
            </td>
          </tr>
          <tr>
            <td>&mdash;</td>
            <td>RFP# 342-2025-02</td>
            <td>
              <a href="/docs/RFP_342_2025_02_Questions_from_Bidders_w_IBAC_responses.pdf" target="_blank">IBAC Claims Integrity Audit and Review Services Question and Answer</a>
            </td>
          </tr>
          <tr>
            <td>04/09/2025</td>
            <td>RFP# 342-2025-02-02</td>
            <td>
              <a href="/docs/Amendment_2_IBAC_Claims_Integrity_Audit_RFP.pdf" target="_blank">Amendment # 2 IBAC Claims Integrity Audit and Review Services</a>
            </td>
          </tr>
          <tr>
            <td>04/09/2025</td>
            <td>RFP# 342-2025-02-01</td>
            <td>
              <a href="/docs/Amendment 1 IBAC Claims Integrity Audit RFP Final.pdf" target="_blank">Amendment #1 IBAC Claims Integrity Audit and Review Services</a>
            </td>
          </tr>
          <tr>
            <td>04/09/2025</td>
            <td>RFP# 342-2025-02</td>
            <td>
              <a href="/docs/IBAC Claims Integrity Audit RFP Final.pdf" target="_blank">IBAC Claims Integrity Audit and Review Services</a>
            </td>
          </tr>
            
          </tbody>
        </table>
      </div>
        `;
  }
}
customElements.define("active-procurements", ActiveProcurements);
