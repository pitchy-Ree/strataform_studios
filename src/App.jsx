import { useState } from 'react'

import '../src/styles/base/app.less'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <body>
        <h1>Strataform Studios</h1>
        <h5>This. Is. STRATA</h5>
      </body>
    </>
  )
}

export default App
