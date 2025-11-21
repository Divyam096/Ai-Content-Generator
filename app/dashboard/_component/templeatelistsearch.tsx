"use client"
import React, { useEffect, useMemo } from 'react'
import templatesData from '@/lib/templates'
import TemplateCard from './templatecard'

export interface TEMPLATE{
    name: string,
    desc: string,
    icon: string,
    category: string,
    slug: string,
    aiPrompt: string,
    form?: FORM[]
}

export interface FORM{
    label: string,
    field: string,
    name: string,
    required?: boolean
}


function TemplateListSection({ userSearchInput }: { userSearchInput?: string }) {
    // Ensure templates is an array - handle both direct import and wrapped default export
    const templatesArray = useMemo(() => {
        // Check if it's already an array
        if (Array.isArray(templatesData)) {
            return templatesData;
        }
        // Check if it has a default property that's an array
        if ((templatesData as any)?.default && Array.isArray((templatesData as any).default)) {
            return (templatesData as any).default;
        }
        // Fallback to empty array
        return [];
    }, []);
    
    // Debug: Check if templates are loaded
    useEffect(() => {
        console.log('Templates Data:', templatesData);
        console.log('Templates Data Type:', typeof templatesData);
        console.log('Is Array:', Array.isArray(templatesData));
        console.log('Templates Count:', templatesArray.length);
        if (templatesArray.length > 0) {
            console.log('First Template:', templatesArray[0]);
        }
    }, [templatesArray]);
    
    // Filter templates based on search input (only if userSearchInput is a non-empty string)
    const filteredTemplates = useMemo(() => {
        if (!userSearchInput || userSearchInput.trim() === '') {
            return templatesArray;
        }
        
        const searchTerm = userSearchInput.toLowerCase().trim();
        return templatesArray.filter((item: TEMPLATE) => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.desc.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
    }, [userSearchInput, templatesArray]);
    
    // Debug: Log search input changes
    useEffect(() => {
        console.log('Search Input Changed:', userSearchInput);
        console.log('Filtered Templates Count:', filteredTemplates.length);
    }, [userSearchInput, filteredTemplates.length]);
    
    // If no templates, show error message
    if (templatesArray.length === 0) {
        return (
            <div className="p-10 text-center text-red-500">
                <p>Error: Templates could not be loaded.</p>
                <p className="text-sm mt-2">Please check the console for details.</p>
            </div>
        );
    }
    
    // Show "no results" message if search returns empty but user has searched
    if (filteredTemplates.length === 0 && userSearchInput && userSearchInput.trim() !== '') {
        return (
            <div className="p-10 text-center">
                <p className="text-lg text-gray-600">No templates found matching "{userSearchInput}"</p>
                <p className="text-sm text-gray-500 mt-2">Try searching with different keywords</p>
            </div>
        );
    }
    
    return (
      <div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-10">
        {filteredTemplates.map((item: TEMPLATE, index: number) => (
          <TemplateCard key={index} {...item} />
        ))}
      </div>
    );
  }
  
  export default TemplateListSection;
