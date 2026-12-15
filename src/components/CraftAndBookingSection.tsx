import { FormEvent, useState } from 'react';
import { CalendarCheck2, Check } from 'lucide-react';
import { CRAFT_OVEN_IMAGE } from '../data/pizzas';
import { TableBooking } from '../types/pizza';
import { ResilientImage } from './ResilientImage';

interface CraftAndBookingSectionProps {
  savedBooking: TableBooking | null;
  onSaveBooking: (booking: TableBooking) => void;
  onClearBooking: () => void;
}

const TIME_SLOTS = [
  '11:30',
  '12:30',
  '17:30',
  '18:30',
  '19:30',
  '20:30',
  '21:15',
];

export function CraftAndBookingSection({
  savedBooking,
  onSaveBooking,
  onClearBooking,
}: CraftAndBookingSectionProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('请填写您的姓名与联系电话。');
      return;
    }
    setError('');
    const randomCode = `DB-${Math.floor(1000 + Math.random() * 9000)}`;
    onSaveBooking({
      bookingCode: randomCode,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      note: note.trim(),
    });
  };

  return (
    <section
      id="cau-chuyen"
      className="py-12 sm:py-16 border-t border-[#E2E2DE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Craftsmanship Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-[#E2E2DE]">
              <ResilientImage
                src={CRAFT_OVEN_IMAGE}
                alt="披萨匠人在砖窑前手工拉展 72 小时低温发酵的面团"
                title="手工揉面与砖窑烤制"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-[#B91C1C] mb-2">
                传统窑烤工艺
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight text-balance mb-5">
                七十二小时低温等待，只为炉火九十秒绽放
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#52525B] leading-relaxed">
                <p>
                  我们拒绝使用压面机与速发酵母。每一团 Caputo Tipo 00 意式面粉都与天然酵种拌合后在 4°C 环境中低温慢酵整整 72 小时，充分分解面筋蛋白，烤出的饼底外层酥脆轻盈、内里柔软易消化。
                </p>
                <p>
                  门店内的穹顶耐火砖窑以干燥橡木持续升温至 485°C。披萨置于火山石底板上仅需 90 秒即可受热蓬松，饼边自然烤出豹纹焦斑，同时锁住鲜奶酪与番茄酱汁的水润本味。
                </p>
              </div>
            </div>

            {/* Attributable Testimonial adjacent to claim */}
            <figure className="mt-8 pt-6 border-t border-[#E2E2DE]">
              <blockquote className="text-sm text-[#18181B] italic leading-relaxed">
                “以前吃厚底披萨总觉得沉重，但尝过 Forno Rosso 的 72 小时发酵面饼后，饼边空气感十足，番茄的酸甜和奶香也完全没有被烤干。”
              </blockquote>
              <figcaption className="mt-2.5 text-xs text-[#52525B]">
                <span className="font-semibold text-[#18181B]">林知远</span>{' '}
                <span aria-hidden="true">·</span> 室内建筑设计师，上海静安
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Table Reservation Module */}
        <div
          id="dat-ban"
          className="bg-white border border-[#E2E2DE] rounded-xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#B91C1C] mb-2">
                堂食席位预约
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] text-balance">
                预订炉边席位，品尝刚出炉的窑烤风味
              </h3>
              <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                开放式厨房设有 12 个窑炉吧台位及安静庭院卡座。提前预约可为您保留心仪用餐位置。
              </p>

              <dl className="mt-6 pt-5 border-t border-[#EFEFED] space-y-2 text-xs sm:text-sm text-[#52525B]">
                <div className="flex justify-between gap-4">
                  <dt>门店地址：</dt>
                  <dd className="text-[#18181B] font-medium text-right">
                    上海市静安区安福路 42 号
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>营业时间：</dt>
                  <dd className="text-[#18181B] font-medium tabular-nums text-right">
                    11:00 – 22:30（周一至周日）
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>订座专线：</dt>
                  <dd className="text-[#18181B] font-medium tabular-nums text-right">
                    021-5404-4242
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              {savedBooking ? (
                <div className="p-6 bg-[#F8F8F6] border border-[#E2E2DE] rounded-xl">
                  <div className="flex items-center gap-2.5 text-[#18181B] mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#18181B] text-white flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[#52525B]">桌位预约成功</p>
                      <h4 className="font-serif text-xl font-bold text-[#18181B] tabular-nums">
                        预约编号 #{savedBooking.bookingCode}
                      </h4>
                    </div>
                  </div>

                  <dl className="mt-4 pt-4 border-t border-[#E2E2DE] grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#52525B]">预订人</dt>
                      <dd className="font-medium text-[#18181B]">
                        {savedBooking.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#52525B]">联系电话</dt>
                      <dd className="font-medium text-[#18181B] tabular-nums">
                        {savedBooking.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#52525B]">用餐时间</dt>
                      <dd className="font-medium text-[#18181B] tabular-nums">
                        {savedBooking.time} · {savedBooking.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#52525B]">用餐人数</dt>
                      <dd className="font-medium text-[#18181B] tabular-nums">
                        {savedBooking.guests} 位
                      </dd>
                    </div>
                    {savedBooking.note && (
                      <div className="col-span-2">
                        <dt className="text-xs text-[#52525B]">席位备注</dt>
                        <dd className="font-medium text-[#18181B]">
                          {savedBooking.note}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={onClearBooking}
                      className="px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E2E2DE] hover:border-[#18181B] rounded-lg transition-colors cursor-pointer min-h-[40px]"
                    >
                      修改或重新预约
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-[#18181B] mb-1.5"
                      >
                        您的姓名 *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="例：陈思雨"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] focus:outline-none focus:border-[#B91C1C] min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-[#18181B] mb-1.5"
                      >
                        联系电话 *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="138 0013 8000"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] tabular-nums focus:outline-none focus:border-[#B91C1C] min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold text-[#18181B] mb-1.5"
                      >
                        用餐日期
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayStr}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] tabular-nums focus:outline-none focus:border-[#B91C1C] min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold text-[#18181B] mb-1.5"
                      >
                        时段选择
                      </label>
                      <select
                        id="booking-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] tabular-nums focus:outline-none focus:border-[#B91C1C] min-h-[44px]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-semibold text-[#18181B] mb-1.5"
                      >
                        用餐人数
                      </label>
                      <select
                        id="booking-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] tabular-nums focus:outline-none focus:border-[#B91C1C] min-h-[44px]"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                          <option key={num} value={num}>
                            {num} 位
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-note"
                      className="block text-xs font-semibold text-[#18181B] mb-1.5"
                    >
                      座位偏好备注（选填）
                    </label>
                    <input
                      id="booking-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="例：希望靠窗或靠近烤炉吧台区"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] focus:outline-none focus:border-[#B91C1C] min-h-[44px]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#18181B] hover:bg-[#B91C1C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                    >
                      <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
                      <span>立即确认订座</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
