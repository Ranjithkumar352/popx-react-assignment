const MobileLayout = ({ children }) => {
  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        {children}
      </div>
    </div>
  );
};

export default MobileLayout;