import type { Module } from "./types";

export const q4: Module[] = [
  {
    number: 10,
    quarter: 4,
    title: "The Differential Engine",
    blurb: "The matrix of anchor cases, the taxonomy of traps, and the validation pass that turns heuristics into defensible rules.",
    units: [
      {
        id: "M10U1",
        module: 10,
        title: "The differential matrix",
        minutes: 80,
        body: [
          "A differential matrix is a two-dimensional table: rows are the pattern combinations that occur in practice, columns are the discriminating tests. The rows are constructed from real cases — for example, 'nodular mesangial sclerosis in a diabetic patient', 'oncocytic tumour in a young patient', 'crescentic GN with negative IF', 'proteinuria after transplant'. Each row lists the entities that produce that pattern and the single test that separates them.",
          "The matrix is built by iteration. The first draft lists the obvious entities; the second pass adds the mimics; the third pass adds the rare entities that are easily missed. The curriculum's matrix was built from 24 anchor cases and then expanded with the cases that caused errors in the gates. The value of the matrix is that it makes the differential explicit and therefore auditable.",
          "Each cell of the matrix should contain a test, not a disease. 'Membranous versus diabetic nephropathy' is not a useful cell; 'subepithelial deposits on EM versus linear IgG on IF' is. The test must be one that the pathologist can actually perform, and it must be specific enough to resolve the pair. A test that does not resolve the pair is not a discriminating test.",
          "The matrix should be reviewed after every difficult case. When a case resolves in a way the matrix did not predict, the matrix is wrong and should be corrected. This is the same correction discipline used for citations: re-derive the claim from the source rather than defending it. A matrix that is never revised becomes a monument to the author's biases."
        ],
        keyPoints: [
          "Rows = pattern combinations; columns = discriminating tests.",
          "Each cell contains a test, not a disease.",
          "Build by iteration: obvious entities, mimics, rare entities.",
          "Review after every difficult case and correct the matrix.",
          "A matrix that is never revised becomes a monument to bias."
        ],
        traps: [
          "Filling cells with disease names instead of tests.",
          "Building the matrix from textbook lists rather than real cases.",
          "Never revising the matrix after a diagnostic error."
        ],
        resources: [
          { label: "Heptinstall's Pathology of the Kidney — differential tables", kind: "Book", note: "Reference text; preview before purchase." },
          { label: "Diagnostic Pathology: Kidney Diseases (Colvin)", kind: "Book", note: "Pattern-first quick reference." },
          { label: "Arkana — differential diagnosis teaching", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" }
        ]
      },
      {
        id: "M10U2",
        module: 10,
        title: "The trap taxonomy, part one",
        minutes: 70,
        body: [
          "A trap is a case that is systematically misread because the first impression is compelling and the discriminating feature is subtle. The curriculum's trap deck grew to 25 entries, each with an error trace, a rule, and a source. The first twelve are the ones that recur most often in practice.",
          "Trap 1: calling membranous nephropathy on H&E thickening without silver spikes. Trap 2: calling diabetic nodules without Congo red and kappa/lambda. Trap 3: calling FSGS on a single level without examining every glomerulus. Trap 4: calling linear IgG in diabetes anti-GBM disease. Trap 5: calling C3-dominant disease post-infectious without checking the time course. Trap 6: calling pauci-immune crescentic GN on formalin-fixed tissue with destroyed antigens.",
          "Trap 7: calling transplant glomerulopathy recurrent MPGN. Trap 8: calling oncocytoma chromophobe without CK7. Trap 9: calling renal medullary carcinoma collecting duct carcinoma in a young patient with sickle cell trait. Trap 10: calling malignant rhabdoid tumour without INI1. Trap 11: calling amyloid fibrillary glomerulopathy because the fibrils look similar. Trap 12: calling CNI toxicity rejection because the biopsy shows inflammation.",
          "Each trap is written as a one-sentence rule: 'If X, then test Y before concluding Z.' The rule is more useful than the story because it can be applied in real time. The error trace is kept because it explains why the trap works — the first impression is usually correct in the common case, and the trap is the uncommon exception."
        ],
        keyPoints: [
          "A trap is a systematic misread, not a random error.",
          "Write each trap as 'If X, test Y before concluding Z'.",
          "The first impression is usually right; the trap is the exception.",
          "Keep the error trace to understand why the trap works.",
          "The rule must be applicable in real time."
        ],
        traps: [
          "Treating a trap list as trivia rather than as a decision aid.",
          "Recording the story without recording the rule.",
          "Forgetting to re-check the trap list after a new error."
        ],
        resources: [
          { label: "Arkana — case-based traps and quizzes", url: "https://www.arkanalabs.com/education/quizzes", kind: "Course", verified: "V" },
          { label: "PathologyOutlines — differential diagnosis pages", url: "https://www.pathologyoutlines.com", kind: "Atlas", verified: "D" }
        ]
      },
      {
        id: "M10U3",
        module: 10,
        title: "The trap taxonomy, part two",
        minutes: 70,
        body: [
          "The second half of the trap deck covers the entities that are rare enough to be missed on a first pass. Trap 13: missing a second disease in a diabetic patient because the diabetes explains everything. Trap 14: missing IgA nephropathy in a patient with liver disease because the liver disease explains the IgA deposition. Trap 15: missing a monoclonal gammopathy because the bone marrow was normal.",
          "Trap 16: calling a regenerating tubule carcinoma. Trap 17: calling a healing crescent a chronic crescent. Trap 18: calling a cholesterol cleft a crystal of another type. Trap 19: missing a TMA because the biopsy was read only for glomerulonephritis. Trap 20: calling a pre-eclamptic biopsy lupus nephritis.",
          "Trap 21: missing sarcoid granulomas because only one level was examined. Trap 22: calling a drug-induced AIN chronic because the infiltrate was sparse. Trap 23: missing a hereditary syndrome because the tumour was solitary. Trap 24: calling a hybrid oncocytic tumour oncocytoma. Trap 25: missing a recurrent disease because the native biopsy was not reviewed.",
          "The traps are organized by the error they cause rather than by the disease they involve. This is deliberate: the same error — anchoring, availability, confirmation — produces different missed diagnoses in different contexts. Naming the cognitive error makes the trap portable across cases."
        ],
        keyPoints: [
          "Traps 13–25 are the rare-entity traps.",
          "Organize traps by the cognitive error, not the disease.",
          "Anchoring and availability explain most missed second diseases.",
          "Review the native biopsy in every transplant case.",
          "A normal bone marrow does not exclude a monoclonal gammopathy."
        ],
        traps: [
          "Learning the disease but not the cognitive error.",
          "Assuming the diabetes or the liver disease explains everything.",
          "Skipping the native biopsy review."
        ],
        resources: [
          { label: "Arkana — advanced case quizzes", url: "https://www.arkanalabs.com/education/quizzes", kind: "Course", verified: "V" },
          { label: "PubMed — cognitive bias in pathology", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ]
      },
      {
        id: "M10U4",
        module: 10,
        title: "Validation and re-derivation",
        minutes: 65,
        body: [
          "A rule is only as good as its source. The validation pass takes each pair rule and each trap rule and asks: which published source supports it, and does the source actually say what the rule says? Rules that cannot be mapped to a source are labelled as curriculum rules and kept separate. This is the same discipline used for citations, and it prevents the slow drift from evidence to folklore.",
          "The validation pass also tests the rule against cases. A rule that works in the textbook but fails in practice is either wrong or incomplete. The curriculum's 18 one-sentence rules were each source-mapped, and the ones that could not be mapped were explicitly labelled. The result is a set of rules that can be defended line by line.",
          "The re-derivation habit matters because memory is reconstructive. A rule remembered without its source tends to become more absolute over time. Re-deriving the rule from the source restores the nuance: the exception, the borderline case, the caveat. This is why the curriculum's rules are written with their sources attached.",
          "The final step is to publish the rules where others can challenge them. A rule that is never challenged is a rule that is never tested. The curriculum's rules were reviewed by the supervisor sampling queue, and the ones that survived were the ones that could be explained to a sceptical reader."
        ],
        keyPoints: [
          "Every rule needs a source; unmapped rules are labelled as curriculum rules.",
          "Test rules against cases, not just textbooks.",
          "Re-derive from the source to restore nuance.",
          "Publish rules so they can be challenged.",
          "A rule that is never challenged is never tested."
        ],
        traps: [
          "Treating a curriculum rule as a published fact.",
          "Remembering the rule without the exception.",
          "Never challenging a rule because it 'works'."
        ],
        resources: [
          { label: "PubMed — primary sources for rules", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "EQUATOR Network — reporting standards", url: "https://www.equator-network.org", kind: "Standard", verified: "V" }
        ]
      }
    ]
  },
  {
    number: 11,
    quarter: 4,
    title: "Professional, Research, and Teaching Craft",
    blurb: "Sign-out comments, incident review, research reporting standards, and the teaching package.",
    units: [
      {
        id: "M11U1",
        module: 11,
        title: "The sign-out comment and incident review",
        minutes: 70,
        body: [
          "The sign-out comment is the paragraph after the diagnosis. It should state the reasoning in three sentences: what was seen, what it means, and what to do next. A comment that merely restates the diagnosis adds no value; a comment that explains the differential and the next test does. The best comments are written for the clinician who has not seen the slides.",
          "An incident review is a structured response to a diagnostic error or a near miss. The template has four fields: what happened, why it happened, what was done, and what will change. The review should be blameless but not consequence-free; the point is to fix the system, not to punish the person.",
          "The curriculum's incident-review template was developed on a real error (a missed second disease in a diabetic patient). The review identified the cognitive error (anchoring), the system factor (the clinical question was not written on the requisition), and the fix (a mandatory clinical-question field and a second-disease checklist). The template is short enough to be used in real time.",
          "The audit cycle is the routine version of incident review. A sample of reports is reviewed against a standard, the findings are summarized, and a change is implemented. The audit should be small enough to be completed and specific enough to change behaviour. A audit that finds 'everything is fine' is either perfect or not looking."
        ],
        keyPoints: [
          "Comment = what was seen, what it means, what to do next.",
          "Incident review: what, why, what was done, what will change.",
          "Blameless but not consequence-free.",
          "Audit cycle: sample, standard, finding, change.",
          "An audit that finds nothing is either perfect or not looking."
        ],
        traps: [
          "Writing a comment that restates the diagnosis.",
          "Treating incident review as a punitive exercise.",
          "Running an audit without a standard to audit against."
        ],
        resources: [
          { label: "CAP — quality management and audit", url: "https://www.cap.org", kind: "Standard", verified: "D" },
          { label: "ICMJE — integrity and peer review", url: "https://www.icmje.org", kind: "Standard", verified: "D" }
        ]
      },
      {
        id: "M11U2",
        module: 11,
        title: "Research craft: specific aims, TRIPOD+AI, CARE",
        minutes: 75,
        body: [
          "A specific-aims page is a one-page argument with three parts: the gap, the approach, and the expected outcome. It should be written so that a reviewer who knows nothing about the project can understand why it matters. The curriculum's aims page was built on the year's real artifacts — the differential matrix, the trap deck, and the allograft protocol — rather than on invented preliminary data.",
          "Reporting standards are the grammar of research. CARE is the standard for case reports: it requires the clinical timeline, the diagnostic reasoning, and the patient's perspective. STROBE is for observational studies. PRISMA is for systematic reviews. TRIPOD+AI is for prediction models, and it requires the model's intended use, the data source, the candidate predictors, the validation, and the calibration.",
          "The TRIPOD+AI statement was published in BMJ in 2024 (BMJ 2024;385:e078378). The curriculum banked the record but could not obtain the full text, so the checklist items were not quoted. This is the honesty rule in action: a citation is not the same as a full-text reading, and the report should state which is which.",
          "A research portfolio should include the checklist that matches the design. The checklist is not a bureaucratic hurdle; it is a structured way to ensure that the methods are reported completely enough to be reproduced. A study that cannot be reproduced cannot be validated, and a study that cannot be validated cannot be translated."
        ],
        keyPoints: [
          "Specific aims: gap, approach, expected outcome — one page.",
          "CARE for case reports, STROBE for observational, PRISMA for reviews, TRIPOD+AI for prediction models.",
          "TRIPOD+AI: BMJ 2024;385:e078378.",
          "A citation is not a full-text reading.",
          "Report against the checklist that matches the design."
        ],
        traps: [
          "Writing aims without a stated gap.",
          "Claiming to have read a full text when only the abstract was available.",
          "Using the wrong reporting checklist for the design."
        ],
        resources: [
          { label: "TRIPOD+AI statement (BMJ 2024;385:e078378)", url: "https://www.bmj.com/content/385/bmj-2023-078378", kind: "Standard", verified: "V" },
          { label: "TRIPOD+AI record (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/38626948/", kind: "Paper", verified: "V" },
          { label: "TRIPOD — checklists", url: "https://www.tripod-statement.org", kind: "Standard", verified: "V" },
          { label: "EQUATOR Network — TRIPOD entry", url: "https://www.equator-network.org/reporting-guidelines/tripod/", kind: "Standard", verified: "V" },
          { label: "CARE statement", url: "https://www.care-statement.org", kind: "Standard", verified: "D" }
        ]
      },
      {
        id: "M11U3",
        module: 11,
        title: "Teaching craft: rubric, crash course, mentorship",
        minutes: 70,
        body: [
          "A rubric makes grading transparent. The curriculum's rubric used five dimensions on a 0–3 scale, with a pass mark of 11/15: diagnostic accuracy, differential reasoning, use of sources, communication, and a log-habit dimension. The dimensions are deliberately mixed: knowledge alone does not make a competent pathologist, and the log-habit dimension rewards the behaviour that sustains learning.",
          "A crash course is a short, structured introduction to a subject. The curriculum's crash course was a four-week arc mapped to the first five modules, with measurable objectives and an assessment plan. Each week had a theme, a set of readings, a case, and a short quiz. The course was designed for a learner with no prior pathology background.",
          "Mentorship is a structured relationship, not an informal chat. The curriculum's mentorship plan had six weekly goals and a set of coaching mechanics: direct observation of sign-out, case review, feedback on reports, and a quarterly review. The plan was constrained by the real limitations of the program — no external supervisor, no live cases — and stated those constraints honestly.",
          "The teaching package as a whole is a portfolio artifact. It demonstrates that the learner can not only diagnose but also explain, assess, and train. This is the skill that distinguishes a professor-track pathologist from a diagnostician: the ability to make others competent."
        ],
        keyPoints: [
          "Rubric: five dimensions, 0–3, pass 11/15.",
          "Crash course: four weeks, objectives, readings, cases, quizzes.",
          "Mentorship: structured goals, direct observation, feedback.",
          "Teaching is a portfolio artifact.",
          "The ability to make others competent distinguishes a professor-track pathologist."
        ],
        traps: [
          "Grading on knowledge alone.",
          "Designing a course without measurable objectives.",
          "Treating mentorship as informal chat."
        ],
        resources: [
          { label: "ASN — teaching and mentorship resources", url: "https://www.asn-online.org", kind: "Course", verified: "D" },
          { label: "USCAP — educational resources", url: "https://www.uscap.org", kind: "Course", verified: "D" }
        ]
      },
      {
        id: "M11U4",
        module: 11,
        title: "Audit, quality, and the honest portfolio",
        minutes: 60,
        body: [
          "Quality assurance in pathology is a loop: define a standard, measure against it, find the gap, close the gap, and measure again. The curriculum's audit cycle ran monthly, with a checklist of process items and a review of the month's deliverables. The audit was honest: when a deliverable was missed, it was recorded as missed, with a repair plan.",
          "The honest portfolio is the opposite of the polished portfolio. It states what was done, what was not done, and what remains uncertain. The curriculum's portfolio included a 'honest gaps' block that listed the unresolved items: the WHO text not accessed, the TRIPOD+AI checklist not quoted, the external validation not obtained. This is more credible than a portfolio that claims completeness.",
          "The reason to keep the honesty apparatus is that it survives scrutiny. A portfolio that overstates its achievements is fragile; a portfolio that states its limitations is robust. The same principle applies to research: a paper that reports its limitations is more likely to be believed than one that does not.",
          "The final step is to seek external validation. The curriculum's scores were all self-assessed and flagged for supervisor sampling; none was ever sampled. This is the largest caveat on the entire program. The lesson for the learner is to build the sampling into the plan from the beginning, rather than to queue it indefinitely."
        ],
        keyPoints: [
          "Audit loop: standard, measure, gap, close, measure again.",
          "Record missed deliverables honestly, with a repair plan.",
          "The honest portfolio states what was not done.",
          "Limitations make a portfolio credible, not weak.",
          "Build external validation into the plan from the start."
        ],
        traps: [
          "Hiding a missed deliverable.",
          "Claiming completeness that cannot be defended.",
          "Queueing external validation indefinitely."
        ],
        resources: [
          { label: "CAP — quality management", url: "https://www.cap.org", kind: "Standard", verified: "D" },
          { label: "ICMJE — conflicts of interest and integrity", url: "https://www.icmje.org", kind: "Standard", verified: "D" }
        ]
      }
    ]
  },
  {
    number: 12,
    quarter: 4,
    title: "Capstone",
    blurb: "The board simulation, the professor-readiness statement, and the maintenance calendar that keeps the skill alive.",
    units: [
      {
        id: "M12U1",
        module: 12,
        title: "The board simulation method",
        minutes: 75,
        body: [
          "The board simulation is an examination of the whole curriculum, not of a single module. The curriculum's Q4 used eight synthetic cases, each answered with a ranked five-item differential, supporting and contradicting evidence for the top diagnosis, a stated confidence, and a recommended workup. The cases were constructed fresh at the start of the examination, not drawn from the study notes.",
          "The method is deliberate. A ranked differential forces the learner to commit to an order, which is closer to clinical practice than a single answer. Supporting and contradicting evidence forces the learner to state why the top diagnosis is the top, and why the others are less likely. The stated confidence forces calibration. The recommended workup forces the learner to think about what to do next.",
          "The scoring rubric rewards the process as much as the answer. A correct diagnosis with no reasoning scores lower than a near-miss with a well-argued differential. This is because the process is what transfers to new cases; the answer is specific to this case.",
          "The two-pass protocol is part of the method. Answer everything, then re-read the rubric item by item before closing. The curriculum's retrospective called this the strongest single process of the year: every rubric miss was caught in-session and converted into a numbered rule. The final gate scored 160/168 (95.2 percent), with 8/8 cases at or above the bar."
        ],
        keyPoints: [
          "Q4: eight synthetic cases, ranked five-item differentials.",
          "State supporting and contradicting evidence for the top diagnosis.",
          "State confidence and recommended workup.",
          "The rubric rewards reasoning, not just the answer.",
          "Two-pass protocol: answer, then re-read the rubric."
        ],
        traps: [
          "Answering with a single diagnosis instead of a ranked differential.",
          "Omitting contradicting evidence.",
          "Skipping the two-pass protocol because the answer 'looks right'."
        ],
        resources: [
          { label: "Arkana — board-style quizzes", url: "https://www.arkanalabs.com/education/quizzes", kind: "Course", verified: "V" },
          { label: "USCAP — board review resources", url: "https://www.uscap.org", kind: "Course", verified: "D" }
        ]
      },
      {
        id: "M12U2",
        module: 12,
        title: "The professor-readiness statement",
        minutes: 60,
        body: [
          "A professor-readiness statement is an evidence-linked argument that the learner has reached the level the program targeted. It is not a claim of a formal credential; it is a statement of what the learner can do, with the evidence for each claim. The curriculum's statement covered four competencies: diagnostic mastery, research craft, teaching craft, and quality assurance.",
          "Each competency is supported by an artifact. Diagnostic mastery is supported by the gate scores and the differential matrix; research craft by the aims page, the reporting checklists, and the peer review; teaching craft by the crash course, the rubric, and the mentorship plan; quality assurance by the audit cycle and the incident review. The artifacts are the evidence; the statement is the argument that links them.",
          "The statement must also state the limitations. The curriculum's statement listed five: the absence of external validation, the paywalled sources not accessed, the image-source outage, the self-assessed scores, and the unverified deep links. A statement that omits its limitations is not credible; a statement that includes them is.",
          "The honest career frame is part of the statement. A master's degree does not confer professor status; a professorship is a formal credential path. What the program provides is the skill layer that the formal path will demand, and a portfolio that positions the learner for applications and interviews. The statement should say this plainly."
        ],
        keyPoints: [
          "Evidence-linked argument, not a credential claim.",
          "Four competencies: diagnostic, research, teaching, quality.",
          "Every competency supported by an artifact.",
          "State the limitations; they make the statement credible.",
          "A master's degree does not confer professor status."
        ],
        traps: [
          "Claiming a credential that has not been conferred.",
          "Listing competencies without artifacts.",
          "Omitting limitations."
        ],
        resources: [
          { label: "ICMJE — authorship and integrity", url: "https://www.icmje.org", kind: "Standard", verified: "D" },
          { label: "EQUATOR Network — reporting standards", url: "https://www.equator-network.org", kind: "Standard", verified: "V" }
        ]
      },
      {
        id: "M12U3",
        module: 12,
        title: "The maintenance calendar",
        minutes: 55,
        body: [
          "Skill decays without maintenance. The curriculum's maintenance calendar is a 12-month cycle with three cadences: weekly, monthly, and quarterly. Weekly: 10 cards from the deck and one case review. Monthly: 20 unknown cases and one audit. Quarterly: a re-audit, a re-verification of sources, and a rehearsal of the board simulation.",
          "The calendar is designed to be sustainable. Ten cards a week is achievable in a busy clinical week; 20 unknown cases a month is a half-day; a quarterly re-audit is a morning. The calendar is also designed to be honest: if a month is missed, the deficit is recorded and repaired in the next month, not hidden.",
          "The calendar includes a re-verification run. Sources change; links break; guidelines update. A quarterly check of the guideline index, the Banff repository, and the key papers keeps the knowledge current. The curriculum's re-verification runs found several dead links and recorded them honestly.",
          "The final element is the external validation. The calendar includes a quarterly request for supervisor sampling: a request for an expert to review a sample of cases and scores. This is the piece the curriculum could not complete, and the piece that the learner should build in from the start."
        ],
        keyPoints: [
          "Weekly: 10 cards + 1 case. Monthly: 20 unknowns + 1 audit. Quarterly: re-audit, re-verify, rehearse.",
          "Sustainable cadence beats heroic bursts.",
          "Record and repair missed months honestly.",
          "Re-verify sources quarterly; links and guidelines change.",
          "Build external validation into the calendar."
        ],
        traps: [
          "Designing a calendar that cannot be sustained.",
          "Hiding missed months.",
          "Letting sources go stale without re-verification."
        ],
        resources: [
          { label: "Anki — spaced repetition", url: "https://apps.ankiweb.net", kind: "Tool", verified: "D" },
          { label: "KDIGO — guideline index", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "Banff — central repository", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" }
        ]
      }
    ]
  }
];
