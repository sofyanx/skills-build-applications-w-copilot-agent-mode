import './App.css'

function App() {
  return (
    <main className="min-vh-100 d-flex align-items-center bg-body-tertiary py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <div className="card shadow border-0 rounded-4 overflow-hidden">
              <div className="card-body p-4 p-md-5">
                <p className="text-uppercase text-secondary small fw-semibold mb-2">
                  OctoFit Tracker
                </p>
                <h1 className="display-5 fw-bold mb-3">
                  Modern multi-tier fitness tracking starter
                </h1>
                <p className="lead text-secondary mb-4">
                  React 19 + Vite on the presentation tier, Express + TypeScript on the
                  logic tier, and MongoDB with Mongoose on the data tier.
                </p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="badge text-bg-dark">Frontend: 5173</span>
                  <span className="badge text-bg-primary">Backend: 8000</span>
                  <span className="badge text-bg-success">MongoDB: 27017</span>
                </div>
                <div className="d-flex flex-column flex-sm-row gap-3">
                  <a className="btn btn-primary btn-lg" href="http://localhost:8000/api/health">
                    Check API health
                  </a>
                  <a className="btn btn-outline-secondary btn-lg" href="https://react.dev/">
                    React 19 docs
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
