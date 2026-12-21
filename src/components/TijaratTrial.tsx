import { CopyTrialLink } from './TijaratTrialActions'

const devices = [
  [
    'Web browser',
    'ویب براؤزر',
    'Make invoices and manage stock online from your computer.',
    'کمپیوٹر پر آن لائن بل بنائیں اور اسٹاک سنبھالیں۔',
  ],
  [
    'Desktop app',
    'ڈیسک ٹاپ ایپ',
    'Keep billing offline. Your changes sync when the internet returns.',
    'انٹرنیٹ کے بغیر بھی بل بنائیں۔ کنکشن بحال ہونے پر ڈیٹا خود بخود سنک ہو جائے گا۔',
  ],
  [
    'Mobile app',
    'موبائل ایپ',
    'View sales, stock and balances on your phone. Use a computer to make changes.',
    'فون پر فروخت، اسٹاک اور بقایا جات دیکھیں۔ تبدیلی کے لیے کمپیوٹر استعمال کریں۔',
  ],
]

export function TijaratDevices({ ur }: { ur: boolean }) {
  return (
    <section className="studio-section trial-devices" id="tijarat-devices">
      <div className="studio-wrap">
        <h2>{ur ? 'تجارت کہاں استعمال کر سکتے ہیں؟' : 'Where can I use Tijarat?'}</h2>
        <dl>
          {devices.map((item) => (
            <div key={item[0]}>
              <dt>{item[ur ? 1 : 0]}</dt>
              <dd>{item[ur ? 3 : 2]}</dd>
            </div>
          ))}
        </dl>
        <div className="trial-handoff">
          <p>
            {ur
              ? 'دکان کے کمپیوٹر پر شروع کرنے کے لیے یہ لنک خود کو بھیجیں۔'
              : 'Starting later? Copy the signup link and send it to your shop computer.'}
          </p>
          <CopyTrialLink ur={ur} />
        </div>
      </div>
    </section>
  )
}
