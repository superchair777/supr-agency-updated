import React, { useState, ChangeEvent, FormEvent } from 'react';
import type { ApplicantData } from '../types';
import Modal from './ui/Modal';
import Input from './ui/Input';
import Button from './ui/Button';
import Select from './ui/Select';
import Textarea from './ui/Textarea';
import FileUpload from './ui/FileUpload';
import FormProgress from './FormProgress';
import { useLanguage } from '../i18n/LanguageContext';
import InstagramIcon from './icons/InstagramIcon';
import TiktokIcon from './icons/TiktokIcon';
import FacebookIcon from './icons/FacebookIcon';
import TwitterIcon from './icons/TwitterIcon';
import YouTubeIcon from './icons/YouTubeIcon';
import LinkedInIcon from './icons/LinkedInIcon';

interface ApplicationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialFormData: ApplicantData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
  nationality: '',
  height: '',
  weight: '',
  bustChest: '',
  waist: '',
  hips: '',
  shoeSize: '',
  eyeColor: '',
  hairColor: '',
  photos: null,
  videos: null,
  instagram: '',
  tiktok: '',
  twitter: '',
  youtube: '',
  linkedin: '',
  facebook: '',
  modelingExperience: '',
  specialSkills: '',
  languagesSpoken: '',
  biography: '',
  availability: '',
};

const ApplicationFormModal: React.FC<ApplicationFormModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ApplicantData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicantData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = 3;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
     if (errors[name as keyof ApplicantData]) {
      setErrors(prev => ({...prev, [name]: undefined}));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files });
     if (files && files.length > 0) {
      setErrors(prev => ({...prev, [name]: undefined}));
    }
  };

  const validatePage = (page: number): boolean => {
    const newErrors: Partial<Record<keyof ApplicantData, string>> = {};
    if (page === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = t.firstNameRequired;
      if (!formData.lastName.trim()) newErrors.lastName = t.lastNameRequired;
      if (!formData.email.trim()) {
        newErrors.email = t.emailRequired;
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = t.emailInvalid;
      }
      if (!formData.phone.trim()) newErrors.phone = t.phoneRequired;
      if (!formData.dateOfBirth.trim()) newErrors.dateOfBirth = t.dateOfBirthRequired;
      if (!formData.gender) newErrors.gender = t.genderRequired;
      if (!formData.height.trim()) newErrors.height = t.heightRequired;
    } else if (page === 2) {
      if (!formData.photos || formData.photos.length === 0) newErrors.photos = t.photosRequired;
    }
    
    setErrors(prev => ({...prev, ...newErrors}));
    return Object.keys(newErrors).length === 0;
  }

  const handleNext = () => {
    if (validatePage(currentPage)) {
      setCurrentPage(prev => Math.min(prev + 1, totalPages));
    }
  }

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Validate all pages on final submit
    const page1Valid = validatePage(1);
    const page2Valid = validatePage(2);
    if (!page1Valid || !page2Valid) {
        if (!page1Valid) setCurrentPage(1);
        else if (!page2Valid) setCurrentPage(2);
        return;
    }
    
    setIsSubmitting(true);
    console.log('Submitting application:', formData);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };
  
  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
    setCurrentPage(1);
    onClose();
  }
  
  const steps = [t.step1Title, t.step2Title, t.step3Title];

  const requiredMark = <span className="text-black">*</span>;

  const eyeColorOptions = [ { value: 'brown', label: t.eyeColorBrown }, { value: 'black', label: t.eyeColorBlack }, { value: 'blue', label: t.eyeColorBlue }, { value: 'green', label: t.eyeColorGreen }, { value: 'hazel', label: t.eyeColorHazel }, { value: 'grey', label: t.eyeColorGrey }, ];
  const hairColorOptions = [ { value: 'black', label: t.hairColorBlack }, { value: 'brown', label: t.hairColorBrown }, { value: 'blonde', label: t.hairColorBlonde }, { value: 'red', label: t.hairColorRed }, { value: 'grey', label: t.hairColorGrey }, { value: 'other', label: t.hairColorOther }, ];
  const experienceOptions = [ { value: 'none', label: t.expLevelNone }, { value: 'beginner', label: t.expLevelBeginner }, { value: 'intermediate', label: t.expLevelIntermediate }, { value: 'experienced', label: t.expLevelExperienced }, ];
  const availabilityOptions = [ { value: 'full-time', label: t.availabilityFullTime }, { value: 'part-time', label: t.availabilityPartTime }, { value: 'flexible', label: t.availabilityFlexible }, ];

  return (
    <Modal isOpen={isOpen} onClose={resetForm} title={isSubmitted ? t.formTitleSuccess : t.formTitle}>
      {isSubmitted ? (
        <div className="text-center p-8">
          <h3 className="text-2xl font-serif font-semibold mb-4 text-gray-800">{t.successTitle}</h3>
          <p className="text-gray-600 mb-6">{t.successMessage}</p>
          <Button onClick={resetForm} className="max-w-xs mx-auto">{t.close}</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-2">
          <div className="mb-8">
            <FormProgress currentStep={currentPage} totalSteps={totalPages} stepTitles={steps} />
          </div>
          <div className="space-y-12">
            {currentPage === 1 && (
              <>
                <fieldset>
                  <legend className="font-serif text-2xl mb-6 text-gray-800 w-full border-b pb-2">{t.personalInformation}</legend>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <Input id="firstName" name="firstName" label={<>{t.firstName} {requiredMark}</>} placeholder="e.g. Jane" value={formData.firstName} onChange={handleChange} error={errors.firstName} />
                    <Input id="lastName" name="lastName" label={<>{t.lastName} {requiredMark}</>} placeholder="e.g. Doe" value={formData.lastName} onChange={handleChange} error={errors.lastName} />
                    <Input id="email" name="email" type="email" label={<>{t.emailAddress} {requiredMark}</>} placeholder="e.g. jane.doe@example.com" value={formData.email} onChange={handleChange} error={errors.email} />
                    <Input id="phone" name="phone" type="tel" label={<>{t.phoneNumber} {requiredMark}</>} placeholder="e.g. +1 234 567 890" value={formData.phone} onChange={handleChange} error={errors.phone} />
                    <Input id="dateOfBirth" name="dateOfBirth" label={<>{t.dateOfBirth} {requiredMark}</>} placeholder="MM/DD/YYYY" value={formData.dateOfBirth} onChange={handleChange} error={errors.dateOfBirth} />
                    <Select id="gender" name="gender" label={<>{t.gender} {requiredMark}</>} value={formData.gender} onChange={handleChange} error={errors.gender}>
                      <option value="">{t.selectGender}</option>
                      <option value="female">{t.genderFemale}</option>
                      <option value="male">{t.genderMale}</option>
                      <option value="other">{t.genderOther}</option>
                    </Select>
                    <Input id="nationality" name="nationality" label={t.nationality} placeholder="e.g. American" value={formData.nationality} onChange={handleChange} error={errors.nationality} />
                  </div>
                </fieldset>
                
                <fieldset>
                  <legend className="font-serif text-2xl mb-6 text-gray-800 w-full border-b pb-2">{t.physicalAttributes}</legend>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                    <Input id="height" name="height" label={<>{t.heightCm} {requiredMark}</>} placeholder="175" value={formData.height} onChange={handleChange} error={errors.height} />
                    <Input id="weight" name="weight" label={t.weightKg} placeholder="65" value={formData.weight} onChange={handleChange} />
                    <Input id="bustChest" name="bustChest" label={t.bustChestCm} placeholder="90" value={formData.bustChest} onChange={handleChange} />
                    <Input id="waist" name="waist" label={t.waistCm} placeholder="70" value={formData.waist} onChange={handleChange} />
                    <Input id="hips" name="hips" label={t.hipsCm} placeholder="95" value={formData.hips} onChange={handleChange} />
                    <Input id="shoeSize" name="shoeSize" label={t.shoeSize} placeholder="9.5 / EU 40" value={formData.shoeSize} onChange={handleChange} />
                    <Select id="eyeColor" name="eyeColor" label={t.eyeColor} value={formData.eyeColor} onChange={handleChange}>
                      <option value="">{t.selectEyeColor}</option>
                      {eyeColorOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </Select>
                    <Select id="hairColor" name="hairColor" label={t.hairColor} value={formData.hairColor} onChange={handleChange}>
                      <option value="">{t.selectHairColor}</option>
                      {hairColorOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </Select>
                  </div>
                </fieldset>
              </>
            )}

            {currentPage === 2 && (
              <>
                <fieldset>
                  <legend className="font-serif text-2xl mb-6 text-gray-800 w-full border-b pb-2">{t.mediaUploads}</legend>
                  <div className="space-y-8">
                      <FileUpload 
                        id="photos" name="photos" label={<>{t.photos} {requiredMark