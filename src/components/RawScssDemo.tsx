export const RawScssDemo = () => {
  return (
    <div className="raw-demo">
      <div className="raw-demo-title">
        ?inline Import Demo
      </div>
      <div className="raw-demo-content">
        This SCSS is imported as CSS string with <code>?inline</code> suffix,
        then injected directly into Shadow DOM via <code>&lt;style&gt;</code> tag
        (not <code>&lt;link&gt;</code> tag).
      </div>
    </div>
  );
};
