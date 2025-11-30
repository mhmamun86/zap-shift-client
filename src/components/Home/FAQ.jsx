import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

const faqData = [
  {
    id: '1',
    question: 'How does this posture corrector work?',
    answer:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here's how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.",
  },
  {
    id: '2',
    question: 'Is it suitable for all ages and body types?',
    answer:
      'Yes, the Posture Pro is designed to be highly adjustable and comes in multiple sizes to fit a wide range of body types and ages, ensuring comfort and effective support for everyone.',
  },
  {
    id: '3',
    question: 'Does it really help with back pain and posture improvement?',
    answer:
      'Clinical studies suggest consistent use can significantly reduce back pain by promoting muscle memory and proper spinal alignment. Results vary based on usage consistency.',
  },
  {
    id: '4',
    question: 'Does it have smart features like vibration alerts?',
    answer:
      'Some premium models of Posture Pro include smart sensors and vibration alerts that remind you to correct your posture when you slouch, helping you build better habits actively.',
  },
  {
    id: '5',
    question: 'How will I be notified when the product is back in stock?',
    answer:
      'You can sign up for email notifications on the product page. We will send an alert the moment the item is restocked.',
  },
];
const FAQ = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        <h2 className="text-primary-content font-extrabold text-4xl mb-6">
          Frequently Asked Question (FAQ)
        </h2>
        <p className="font-medium text-[#606060] mb-10">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>
      <Accordion
        type="single"
        collapsible
        className="w-full space-y-3"
        defaultValue="item-2"
      >
        {faqData.map(data => (
          <AccordionItem className="border-0" key={data.id} value={data.id}>
            <AccordionTrigger className="p-5 text-left font-bold bg-base-100 text-primary-content data-[state=open]:bg-[#E6F2F3] rounded-2xl">
              {data.question}
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance data-[state=open]:rounded-b-2xl">
              <p className="px-6 py-4 text-base text-gray-600 bg-[#E6F2F3] border-t border-teal-500/50 data-[state=open]:border-teal-500/50">
                {data.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="flex justify-center mt-12">
        <button className="px-8 py-3 bg-primary text-primary-content font-semibold rounded-full hover:bg-lime-500 transition-colors flex items-center space-x-2">
          <span>See More FAQ's</span>
          <span className="w-8 h-8 rounded-full bg-primary-content flex items-center justify-center text-white">
            →
          </span>
        </button>
      </div>
    </div>
  );
};

export default FAQ;
