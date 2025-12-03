import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <section className="bg-[#333333]">
        <div className="max-w-[1440px] w-full mx-auto px-4 flex items-center flex-wrap">

          <div className="w-full md:w-[35%] flex flex-col justify-between space-y-12">
            <div className="flex flex-col items-start space-y-6">
              <h1 className="font-inter font-bold text-[56px] leading-none text-[#E2DEC6]">
                Hi There, <br /> I'm Bryan
              </h1>

              <p className="font-inter text-[20px] text-[#E2DEC6]">
                I develop cool websites, and <br /> I love doing it.
              </p>

              <button
                className="
                  flex items-center gap-2
                  px-6 py-3
                  text-[20px]
                  font-inter font-medium
                  bg-[#33D4F2] text-white
                  rounded-xl
                  transition-all
                  hover:opacity-90
                  active:scale-95
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 8.25h9m-9 3h6.75M12 20.25c4.556 0 8.25-3.694 8.25-8.25S16.556 3.75 12 3.75 3.75 7.444 3.75 12c0 1.32.31 2.569.862 3.675L3 21l5.625-1.612A8.214 8.214 0 0 0 12 20.25Z"
                  />
                </svg>

                Talk to me
              </button>
            </div>

            <div className="flex flex-row items-center gap-3">
              <span className="font-inter font-bold text-[48px] text-[#E2DEC6]">3</span>
              <span className="font-inter text-[16px] text-[#E2DEC6] leading-tight">
                Years <br /> Experience
              </span>
            </div>
          </div>

          <div className="w-full md:w-[65%] flex justify-center">
            <Image
              src="/image/image1.png"
              alt="Bryan"
              width={914}
              height={636}
              className="object-contain"
            />
          </div>

        </div>
      </section>
      <section className="bg-[#D6F3E6]">
        <div className="max-w-[1440px] w-full mx-auto px-4 flex items-center flex-wrap pt-[100px] pb-[100px]">
          <div className="w-full md:w-[35%] flex flex-col justify-between space-y-12">
            <div className="flex flex-col items-start space-y-6">
              <h1 className="font-inter font-bold text-[42px] leading-none text-[#333333]">
                What I can do for you.
              </h1>

              <p className="font-inter text-[16px] text-[#333333]">
                I help brands turn scrolling into sales with strategies that spark engagement, build community, and drive results. Alongside social media, I design and develop clean, modern websites that align with your brand and convert visitors 
                into customers.<br /><br /> 
                From visuals to ads to websites, I make sure your digital presence isn’t just active—it’s working for your business.
              </p>
              <div className="flex flex-rwo gap-15">
                <div className="flex flex-col items-start">
                  <span className="font-inter font-bold text-[48px] text-[#333333]">100+</span>
                  <span className="font-inter text-[16px] text-[#333333] leading-tight">
                    Projects completed
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-inter font-bold text-[48px] text-[#333333]">23+</span>
                  <span className="font-inter text-[16px] text-[#333333] leading-tight">
                    Excellent reviews
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-[65%] flex justify-center">
            <div className="flex flex-col gap-5 items-center">
              <div className="flex">
                <div className="w-[386] h-[120] bg-[#fff] rounded-2xl flex justify-center">
                  <div className="flex flex-row justify-center gap-5 w-[90%]">
                     <Image
                      src="/image/frame1.svg"
                      alt="Bryan"
                      width={72}
                      height={72}
                      className="object-contain"
                     />
                     <div className="flex flex-col justify-center w-[80%]">
                      <span className="font-inter font-bold text-[20px] text-[#000]">Wordpress Development</span>
                      <span className="font-inter text-[16px] text-[#000]">100+ completed projects</span>
                     </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row gap-5">
                <div className="w-[386] h-[120] bg-[#fff] rounded-2xl flex justify-center">
                  <div className="flex flex-row justify-center gap-5 w-[90%]">
                     <Image
                      src="/image/frame2.svg"
                      alt="Bryan"
                      width={72}
                      height={72}
                      className="object-contain"
                     />
                     <div className="flex flex-col justify-center w-[80%]">
                      <span className="font-inter font-bold text-[20px] text-[#000]">AI Image Generation</span>
                      <span className="font-inter text-[16px] text-[#000]">3 projects</span>
                     </div>
                  </div>
                </div>
                <div className="w-[386] h-[120] bg-[#fff] rounded-2xl flex justify-center">
                  <div className="flex flex-row justify-center gap-5 w-[90%]">
                     <Image
                      src="/image/frame3.svg"
                      alt="Bryan"
                      width={72}
                      height={72}
                      className="object-contain"
                     />
                     <div className="flex flex-col justify-center w-[80%]">
                      <span className="font-inter font-bold text-[20px] text-[#000]">GoHighLevel</span>
                      <span className="font-inter text-[16px] text-[#000]">5+ completed projects</span>
                     </div>
                  </div>
                </div>
              </div>
              <div className="">
                 <div className="flex flex-row gap-5">
                 <div className="w-[386] h-[120] bg-[#fff] rounded-2xl flex justify-center">
                  <div className="flex flex-row justify-center gap-5 w-[90%]">
                     <Image
                      src="/image/frame4.svg"
                      alt="Bryan"
                      width={72}
                      height={72}
                      className="object-contain"
                     />
                     <div className="flex flex-col justify-center w-[80%]">
                      <span className="font-inter font-bold text-[20px] text-[#000]">Date Entry</span>
                      <span className="font-inter text-[16px] text-[#000]">30 projects completed</span>
                     </div>
                  </div>
                </div>
                 <div className="w-[386] h-[120] bg-[#fff] rounded-2xl flex justify-center">
                  <div className="flex flex-row justify-center gap-5 w-[90%]">
                     <Image
                      src="/image/frame5.svg"
                      alt="Bryan"
                      width={72}
                      height={72}
                      className="object-contain"
                     />
                     <div className="flex flex-col justify-center w-[80%]">
                      <span className="font-inter font-bold text-[20px] text-[#000]">Shopify Development</span>
                      <span className="font-inter text-[16px] text-[#000]">30+ projects completed</span>
                     </div>
                  </div>
                </div>
              </div>
              </div>
              <div className="">
                 <div className="w-[386] h-[120] bg-[#fff] rounded-2xl flex justify-center">
                  <div className="flex flex-row justify-center gap-5 w-[90%]">
                     <Image
                      src="/image/frame3.svg"
                      alt="Bryan"
                      width={72}
                      height={72}
                      className="object-contain"
                     />
                     <div className="flex flex-col justify-center w-[80%]">
                      <span className="font-inter font-bold text-[20px] text-[#000]">UI UX Design</span>
                      <span className="font-inter text-[16px] text-[#000]">100+ completed projects</span>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
