const MyReviews = () => {
  return (
    <section className="account-placeholder" aria-labelledby="reviews-title">
      <svg className="account-placeholder__icon" aria-hidden="true">
        <use xlinkHref="/img/icons.svg#icon-star" />
      </svg>
      <h2 className="heading-secondary account-placeholder__title" id="reviews-title">
        My reviews
      </h2>
      <p className="account-placeholder__message">
        The reviews section has not been implemented yet. Your reviews will appear
        here in a future update.
      </p>
      <span className="account-placeholder__status">Coming soon</span>
    </section>
  );
};

export default MyReviews;
