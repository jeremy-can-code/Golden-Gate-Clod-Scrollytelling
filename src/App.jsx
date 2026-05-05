import Hero from './sections/Hero.jsx'
import WhatIsAFeature from './sections/WhatIsAFeature.jsx'
import SparseAutoencoders from './sections/SparseAutoencoders.jsx'
import SteeringSection from './sections/SteeringSection.jsx'
import BayBridgeProblem from './sections/BayBridgeProblem.jsx'
import SafetyFindings from './sections/SafetyFindings.jsx'

export default function App() {
  return (
    <main>
      <Hero />
      <WhatIsAFeature />
      <SparseAutoencoders />
      <SteeringSection />
      <BayBridgeProblem />
      <SafetyFindings />
    </main>
  )
}
