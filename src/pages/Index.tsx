import GradientBackground from "@/components/GradientBackground";

const careFeatures = [
  {
    title: "Smart Appointments",
    description:
      "Patients and clinicians co-manage schedules, visit types, and telehealth links.",
  },
  {
    title: "Diagnostics Hub",
    description:
      "Collect imaging, vitals, and notes in one shared diagnostic workspace.",
  },
  {
    title: "e-Prescriptions",
    description:
      "Send medication plans, refills, and adherence reminders with clarity.",
  },
  {
    title: "Medical History",
    description:
      "Centralize allergies, conditions, and care plans for every encounter.",
  },
  {
    title: "Lab Results",
    description:
      "View trends, flag critical values, and share updates instantly.",
  },
  {
    title: "Symptom Journals",
    description:
      "Patients record symptoms ahead of visits for better, faster decisions.",
  },
];

const coordinationSteps = [
  {
    title: "Before the visit",
    items: [
      "Patients log symptoms, vitals, and questions from their phone.",
      "Clinicians review history, labs, and diagnostics to prep care.",
    ],
  },
  {
    title: "During the visit",
    items: [
      "Collaborative notes keep doctor and patient aligned in real time.",
      "Prescriptions, referrals, and follow-ups are confirmed on the spot.",
    ],
  },
  {
    title: "After the visit",
    items: [
      "Automated reminders for labs, medications, and next appointments.",
      "Secure messaging keeps questions and updates in one thread.",
    ],
  },
];

const Index = () => {
  return (
    <GradientBackground>
      <div className="container mx-auto px-4 py-12">
        <header className="flex flex-col items-center text-center gap-4 mb-12 fade-in">
          <span className="text-sm uppercase tracking-[0.2em] text-indigo-500">
            Mobile Medical Coordination
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            MedSync Care keeps patients and doctors aligned from diagnosis to recovery.
          </h1>
          <p className="text-gray-600 max-w-2xl">
            A single mobile experience for appointments, diagnostics, prescriptions, medical
            history, lab results, and symptom tracking—so care teams stay connected at every
            step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 rounded-full bg-indigo-600 text-white font-semibold shadow">
              Get started as a patient
            </button>
            <button className="px-6 py-3 rounded-full border border-indigo-200 text-indigo-700 font-semibold bg-white">
              Join as a clinician
            </button>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {careFeatures.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr] items-start mb-12">
          <div className="rounded-3xl bg-white/90 border border-white/70 p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Care coordination timeline
            </h2>
            <div className="space-y-6">
              {coordinationSteps.map((step) => (
                <div key={step.title} className="border-l-4 border-indigo-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    {step.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-indigo-600 text-white p-8 shadow-xl">
            <h2 className="text-2xl font-semibold mb-4">Built for mobile care teams</h2>
            <ul className="space-y-4 text-sm leading-relaxed">
              <li>
                <strong>Shared visit notes:</strong> keep the full care team aligned without
                leaving the app.
              </li>
              <li>
                <strong>Secure messaging:</strong> respond to patient questions with context from
                charts and labs.
              </li>
              <li>
                <strong>Insight dashboard:</strong> track adherence, vitals, and upcoming follow-ups
                in one glance.
              </li>
              <li>
                <strong>Continuous history:</strong> connect past appointments, labs, and
                prescriptions.
              </li>
            </ul>
            <button className="mt-6 w-full rounded-full bg-white text-indigo-700 font-semibold py-3">
              Request a demo
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-white/70 bg-white/90 p-8 text-center shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Ready to keep every care moment connected?
          </h2>
          <p className="text-gray-600 mb-6">
            Launch the MedSync Care app to streamline appointments, diagnostics, prescriptions,
            and lab history from one secure mobile workspace.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-6 py-3 rounded-full bg-indigo-600 text-white font-semibold">
              Download the patient app
            </button>
            <button className="px-6 py-3 rounded-full border border-indigo-200 text-indigo-700 font-semibold">
              Book clinician onboarding
            </button>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-500 fade-in">
          <p>© 2025 MedSync Care. Coordinated medical experiences for every patient.</p>
        </footer>
      </div>
    </GradientBackground>
  );
};

export default Index;
