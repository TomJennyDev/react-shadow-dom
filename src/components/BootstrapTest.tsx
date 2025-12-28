export const BootstrapTest = () => {
  return (
    <div style={{ padding: '1rem', border: '2px solid #dee2e6', borderRadius: '0.25rem' }}>
      <h4 style={{ marginBottom: '1rem' }}>Bootstrap CSS Isolation Test</h4>
      
      {/* These Bootstrap classes should NOT have any styling in Shadow DOM */}
      <div className="alert alert-primary" role="alert">
        This should be plain text (no blue background) - Bootstrap "alert alert-primary" class
      </div>

      <button className="btn btn-primary" style={{ marginRight: '0.5rem' }}>
        Plain button (no Bootstrap styling) - "btn btn-primary" class
      </button>

      <button className="btn btn-danger" style={{ marginRight: '0.5rem' }}>
        Plain button (no Bootstrap styling) - "btn btn-danger" class
      </button>

      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="card-body">
          <h5 className="card-title">Card Title</h5>
          <p className="card-text">
            This should be plain text without Bootstrap card styling - "card" class
          </p>
        </div>
      </div>

      <div className="badge bg-success" style={{ marginTop: '1rem' }}>
        Plain text (no badge styling) - "badge bg-success" class
      </div>

      <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6c757d' }}>
        ✅ If the above elements look like plain HTML without Bootstrap styling, 
        Shadow DOM CSS isolation is working correctly!
      </p>
    </div>
  );
};
