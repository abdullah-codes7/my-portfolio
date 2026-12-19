import ReviewForm from '../components/ReviewForm'
import SEO from '../components/SEO'
export default function ReviewPage() {
  return (
    <div style={{ paddingTop: 40 }}>
      <SEO title="Leave a Review — Abdullah" description="Worked with Abdullah? Leave a review about your website, web app or AI tool project." path="/review" />
      <ReviewForm />
    </div>
  )
}
