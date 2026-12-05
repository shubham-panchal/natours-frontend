const Billing = () => {
  return (
    <section className="account-placeholder" aria-labelledby="billing-title">
      <svg className="account-placeholder__icon" aria-hidden="true">
        <use xlinkHref="/img/icons.svg#icon-credit-card" />
      </svg>
      <h2 className="heading-secondary account-placeholder__title" id="billing-title">
        Billing
      </h2>
      <p className="account-placeholder__message">
        Billing management has not been implemented yet.
      </p>
      <span className="account-placeholder__status">Coming soon</span>
    </section>
  );
};

export default Billing;
