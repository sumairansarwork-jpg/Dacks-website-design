import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Accordion from '../components/Accordion'
import { Koala } from '../art/CardArt'
import { FAQ_PAGE } from '../data/site'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function Faqs() {
  usePageMeta('FAQs – Dacks On Dacks Off', 'Answers about Dacks On Dacks Off: ages, play time, players, what is in the box and our return policy.')
  return (
    <>
      <PageHead title="FAQs" crumbs={[{ label: 'FAQs' }]} />
      <div className="page-body">
        <div className="wrap faqp">
          <Accordion items={FAQ_PAGE} />
          <aside className="faqp__side">
            <Koala className="faqp__koala" />
            <h2>Still got a question?</h2>
            <p>Send us a message and we'll get back to you.</p>
            <Link className="btn" to="/enquiry">Make an enquiry</Link>
          </aside>
        </div>
      </div>
    </>
  )
}
