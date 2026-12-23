// Draft text. Bump versions on material changes.
export const META = {
  terms: { title: 'Terms of Service', version: '0.2-draft' },
  privacy: { title: 'Privacy Policy', version: '0.2-draft' },
  effective: 'Not established', updated: 'December 22, 2026', status: 'Draft'
};
export const DOCS = {
terms: [
['Introduction','These draft terms describe the intended rules for using Sentinel, a product in the SecScan context. The legal entity offering it is [to be determined].'],
['Description of the Service','Sentinel is an AI-assisted tool for software security analysis. The current version is a prototype that shows sample results and does not scan code.\nIntended functions include reviewing submitted code, explaining security concepts and suggesting remediation. Features may be incomplete, simulated or unavailable. Credits shown are sample figures, and no price or subscription plan has been set.'],
['AI-Generated Content and Limitations','AI-generated findings may be inaccurate or incomplete. Sentinel does not guarantee that all vulnerabilities will be identified. You must verify findings yourself. Sentinel assists review and does not replace a qualified security assessment.\nFindings can include false positives and can miss real weaknesses. Confidence values are estimates, not proof. A report with no findings does not mean code is secure. Test suggested changes before using them.'],
['Acceptable Use','Do not use Sentinel to break the law, access systems without authorization, or disrupt the service. Submit only code you own or are authorized to analyze.\nYou are responsible for your submissions and for how you use results. Prohibited uses include analyzing code without authority, building or deploying attacks against others, submitting malware to further its use, evading usage limits, probing the service without written permission, and infringing others\' rights.\nRemove passwords, keys and personal data from code before submitting it.'],
['User-Submitted Content','You retain ownership of your source code. Sentinel receives only the permissions needed to process it, under a license still to be defined.\nThe intended permission is limited to processing content to provide the analysis, which may involve service providers. Any further use, including model training, is undecided and is not granted by this draft.'],
['Intellectual Property','Rights in Sentinel itself belong to its owner [to be determined]. These terms give that owner no ownership of your code.\nThird-party material remains subject to its own licenses. Rights in AI-generated output are [pending legal review].'],
['Availability and Changes','The service may change, be interrupted or be discontinued. No level of availability is promised.\nFeatures, limits and credit rules may be revised. Notice periods are [to be determined]. Keep your own copies of code and reports.'],
['Accounts and Security','Accounts are not yet available. Account duties will be defined when authentication exists.\nWhen accounts exist, users are expected to keep credentials confidential and to report suspected unauthorized access through an official contact yet to be established.'],
['Disclaimer of Warranties','To the extent applicable law allows, the service is intended to be provided as is, without warranties. Final wording requires legal review.\nNo warranty is intended that results are accurate, complete or fit for a particular purpose, or that the service will be uninterrupted or error free. Some rights cannot be excluded by law.'],
['Limitation of Liability','[Pending legal review and an established jurisdiction.]'],
['Suspension and Termination','Access may be suspended for misuse. Procedures and appeals are [to be determined].\nGrounds may include breach of these terms, unlawful use or risk to the service or others. The effect on stored content and unused credits is [to be determined].'],
['Changes to These Terms','Revisions will carry a new version number. Material updates may require renewed acceptance.'],
['Governing Law','[Not established.]'],
['Contact','[Official contact not established.]']],
privacy: [
['Introduction','This draft separates what the prototype does today from what is intended later.'],
['Information We May Process','The prototype keeps what you type and attach in this browser tab. A future service may process account details, submitted content, results and usage records. Web fonts load from Google, which receives ordinary request data such as your IP address.\nCategories for a future service may include technical data such as device, browser and log information. Actual collection must be confirmed.'],
['Account Information','No accounts exist, so the prototype collects no sign-in details. A future service may process a name, username, email address, authentication data and credit history. The exact fields are undecided.'],
['Source Code and Submitted Content','In the prototype, analysis is simulated in your browser. How a production service will store source code is undecided.\nThis covers pasted code, uploaded files, file names and messages. Code can contain secrets or personal data, so remove them first. The prototype reads attached files in your browser and does not execute them. Reloading the page clears them.'],
['Artificial Intelligence Processing','The intended design may use self-hosted and external AI providers. Specific providers, their retention, and whether they train on submissions are undecided.\nWith self-hosted processing, models would run on infrastructure operated for Sentinel. With external processing, submitted content would be sent to another company. Which applies to a given request, and whether you can choose, is undecided.'],
['Third-Party Services','The hosting provider and other service providers are undecided.\nEach provider, its purpose and the data it receives must be listed here before launch.'],
['Data Retention','Retention periods, backup retention and deletion procedures are undecided.\nThis includes source code, uploaded files, analysis results, account data and logs. Nothing here promises deletion on any schedule.'],
['Information Security','No specific safeguard or certification is claimed. Deployed measures must be verified before this section is completed.\nNo method of processing or storage can be guaranteed secure. Incident notification procedures are [to be determined].'],
['User Privacy Rights','Available rights and how to use them depend on jurisdiction, which is not established.\nDepending on applicable law, these may include access, correction, deletion, export and objection. No request process exists yet.'],
["Children's Privacy",'Minimum age requirements are [to be determined].\nWhether children may use Sentinel, and any parental consent requirement, must be decided before launch.'],
['International Processing','Processing locations are undecided.\nData could be processed outside your country. Any transfer safeguards are [to be determined].'],
['Changes to This Policy','Revisions will carry a new version number.\nMaterial updates may require you to review and accept the policy again.'],
['Contact','[Official privacy contact not established.]']]
};
