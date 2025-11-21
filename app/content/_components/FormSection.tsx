"use client"

import React, { useState } from 'react'
import { TEMPLATE } from '@/app/dashboard/_component/templeatelistsearch'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface PROPS {
  selectedTemplate?: TEMPLATE;
  userFormInput?: (formData: any) => void;
}

function FormSection({ selectedTemplate, userFormInput }: PROPS) {
  const [formData, setFormData] = useState<any>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userFormInput) {
      userFormInput(formData);
    }
  };

  if (!selectedTemplate) {
    return null;
  }

  return (
    <div className="p-6 shadow-md border rounded-lg bg-white">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center p-3">
          <Image
            src={selectedTemplate.icon}
            alt={selectedTemplate.name}
            width={60}
            height={60}
            className="object-contain"
          />
        </div>
      </div>
      
      <h2 className="font-bold text-3xl mb-3 text-primary text-center">
        {selectedTemplate.name}
      </h2>
      
      <p className="text-gray-500 text-sm mb-8 text-center leading-relaxed">
        {selectedTemplate.desc}
      </p>

      <form className="mt-6" onSubmit={onSubmit}>
        {selectedTemplate.form?.map((item, index) => (
          <div key={index} className="flex flex-col gap-2 mb-6">
            <label className="font-bold text-gray-800 text-sm">{item.label}</label>
            {item.field === "input" ? (
              <Input 
                name={item.name} 
                required={item.required} 
                onChange={handleInputChange}
                value={formData[item.name] || ''}
                className="w-full"
              />
            ) : item.field === "textarea" ? (
              <Textarea 
                name={item.name} 
                required={item.required} 
                onChange={handleInputChange}
                value={formData[item.name] || ''}
                className="w-full min-h-[120px] resize-none"
              />
            ) : null}
          </div>
        ))}

        <Button type="submit" className='w-full py-6 text-base font-semibold bg-primary text-white hover:bg-primary/90 rounded-md mt-4'>
          Generate Content
        </Button>
      </form>
    </div>
  );
}

export default FormSection;
  