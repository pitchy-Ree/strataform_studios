import { useState } from 'react'

import '../src/styles/base/app.less'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <body>
        <div className="container">
          <h1>Strataform Studios</h1>
          <h5>This. Is. STRATA</h5>
        </div>
      </body>
    </>
  )
}

export default App
