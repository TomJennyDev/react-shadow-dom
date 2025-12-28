export const ScssDemo = () => {
  return (
    <div className="scss-demo">
      <div className="scss-demo-title">
        SCSS Component Demo
      </div>
      <div className="scss-demo-content">
        <p>This component uses SCSS with:</p>
        <ul>
          <li>Variables ($primary-color, $spacing)</li>
          <li>Nesting (.scss-demo-title, .scss-demo-content)</li>
          <li>Parent selector (&:hover, &:last-child)</li>
          <li>Math operations ($spacing * 2)</li>
        </ul>
      </div>
    </div>
  );
};
