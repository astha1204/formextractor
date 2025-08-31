import { FormGroup } from '../types';

export const formGroups: FormGroup[] = [
  {
    id: 'social-media',
    name: 'Social Media',
    icon: 'Users',
    description: 'Social platform registration forms',
    forms: [
      {
        id: 'facebook',
        name: 'Facebook',
        description: 'Facebook account setup',
        group: 'social-media',
        icon: 'Facebook',
        fields: [
          { id: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'phone', label: 'Phone Number', type: 'phone', required: true, placeholder: '+1 (555) 000-0000' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'John Doe' }
        ]
      },
      {
        id: 'twitter',
        name: 'Twitter/X',
        description: 'Twitter account registration',
        group: 'social-media',
        icon: 'Twitter',
        fields: [
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: '@username' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'email@example.com' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' },
          { id: 'birthdate', label: 'Birth Date', type: 'text', required: true, placeholder: 'MM/DD/YYYY' }
        ]
      },
      {
        id: 'instagram',
        name: 'Instagram',
        description: 'Instagram account creation',
        group: 'social-media',
        icon: 'Instagram',
        fields: [
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        description: 'Professional networking setup',
        group: 'social-media',
        icon: 'Linkedin',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      },
      {
        id: 'tiktok',
        name: 'TikTok',
        description: 'TikTok account registration',
        group: 'social-media',
        icon: 'Video',
        fields: [
          { id: 'phone', label: 'Phone Number', type: 'phone', required: true, placeholder: 'Phone number' },
          { id: 'email', label: 'Email', type: 'email', required: false, placeholder: 'Email (optional)' },
          { id: 'birthdate', label: 'Birth Date', type: 'text', required: true, placeholder: 'MM/DD/YYYY' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' }
        ]
      }
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    icon: 'ShoppingCart',
    description: 'Online shopping platform registrations',
    forms: [
      {
        id: 'amazon',
        name: 'Amazon',
        description: 'Amazon seller account',
        group: 'ecommerce',
        icon: 'Package',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'businessname', label: 'Business Name', type: 'text', required: true, placeholder: 'Your business name' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Business phone' }
        ]
      },
      {
        id: 'shopify',
        name: 'Shopify',
        description: 'Shopify store setup',
        group: 'ecommerce',
        icon: 'Store',
        fields: [
          { id: 'storename', label: 'Store Name', type: 'text', required: true, placeholder: 'Your store name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'address', label: 'Store Address', type: 'text', required: true, placeholder: 'Store location' }
        ]
      },
      {
        id: 'ebay',
        name: 'eBay',
        description: 'eBay seller registration',
        group: 'ecommerce',
        icon: 'Gavel',
        fields: [
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'etsy',
        name: 'Etsy',
        description: 'Etsy shop creation',
        group: 'ecommerce',
        icon: 'Heart',
        fields: [
          { id: 'shopname', label: 'Shop Name', type: 'text', required: true, placeholder: 'Your shop name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' }
        ]
      },
      {
        id: 'stripe',
        name: 'Stripe',
        description: 'Payment processing setup',
        group: 'ecommerce',
        icon: 'CreditCard',
        fields: [
          { id: 'businessname', label: 'Business Name', type: 'text', required: true, placeholder: 'Legal business name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Business email' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Business phone' },
          { id: 'website', label: 'Website', type: 'text', required: false, placeholder: 'Business website' }
        ]
      }
    ]
  },
  {
    id: 'banking',
    name: 'Banking & Finance',
    icon: 'Building2',
    description: 'Financial services and banking forms',
    forms: [
      {
        id: 'chase',
        name: 'Chase Bank',
        description: 'Chase checking account',
        group: 'banking',
        icon: 'Building2',
        fields: [
          { id: 'ssn', label: 'Social Security Number', type: 'text', required: true, placeholder: 'XXX-XX-XXXX' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'wellsfargo',
        name: 'Wells Fargo',
        description: 'Wells Fargo account opening',
        group: 'banking',
        icon: 'Landmark',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'ssn', label: 'SSN', type: 'text', required: true, placeholder: 'Social Security Number' },
          { id: 'address', label: 'Address', type: 'text', required: true, placeholder: 'Home address' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'bankofamerica',
        name: 'Bank of America',
        description: 'BofA account application',
        group: 'banking',
        icon: 'DollarSign',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'ssn', label: 'SSN', type: 'text', required: true, placeholder: 'XXX-XX-XXXX' }
        ]
      },
      {
        id: 'paypal',
        name: 'PayPal',
        description: 'PayPal account setup',
        group: 'banking',
        icon: 'Wallet',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' }
        ]
      },
      {
        id: 'coinbase',
        name: 'Coinbase',
        description: 'Cryptocurrency exchange',
        group: 'banking',
        icon: 'Coins',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Strong password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'Legal first name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Legal last name' }
        ]
      }
    ]
  },
  {
    id: 'email-services',
    name: 'Email Services',
    icon: 'Mail',
    description: 'Email provider account creation',
    forms: [
      {
        id: 'gmail',
        name: 'Gmail',
        description: 'Google Gmail account',
        group: 'email-services',
        icon: 'Mail',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Strong password' }
        ]
      },
      {
        id: 'outlook',
        name: 'Outlook',
        description: 'Microsoft Outlook email',
        group: 'email-services',
        icon: 'MessageSquare',
        fields: [
          { id: 'email', label: 'Desired Email', type: 'text', required: true, placeholder: 'yourname@outlook.com' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' }
        ]
      },
      {
        id: 'yahoo',
        name: 'Yahoo Mail',
        description: 'Yahoo email account',
        group: 'email-services',
        icon: 'AtSign',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Username' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      },
      {
        id: 'protonmail',
        name: 'ProtonMail',
        description: 'Secure email service',
        group: 'email-services',
        icon: 'Shield',
        fields: [
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Strong password' },
          { id: 'recoveryemail', label: 'Recovery Email', type: 'email', required: false, placeholder: 'Recovery email' },
          { id: 'phone', label: 'Phone', type: 'phone', required: false, placeholder: 'Phone (optional)' }
        ]
      },
      {
        id: 'icloud',
        name: 'iCloud Mail',
        description: 'Apple iCloud email',
        group: 'email-services',
        icon: 'Cloud',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Desired Email', type: 'text', required: true, placeholder: 'name@icloud.com' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      }
    ]
  },
  {
    id: 'streaming',
    name: 'Streaming Services',
    icon: 'Play',
    description: 'Entertainment platform subscriptions',
    forms: [
      {
        id: 'netflix',
        name: 'Netflix',
        description: 'Netflix subscription',
        group: 'streaming',
        icon: 'Play',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'phone', label: 'Phone', type: 'phone', required: false, placeholder: 'Phone (optional)' },
          { id: 'plan', label: 'Plan', type: 'select', required: true, options: ['Basic', 'Standard', 'Premium'] }
        ]
      },
      {
        id: 'spotify',
        name: 'Spotify',
        description: 'Music streaming service',
        group: 'streaming',
        icon: 'Music',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'birthdate', label: 'Birth Date', type: 'text', required: true, placeholder: 'YYYY-MM-DD' }
        ]
      },
      {
        id: 'hulu',
        name: 'Hulu',
        description: 'Hulu streaming account',
        group: 'streaming',
        icon: 'Tv',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' }
        ]
      },
      {
        id: 'disney',
        name: 'Disney+',
        description: 'Disney Plus subscription',
        group: 'streaming',
        icon: 'Star',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'birthdate', label: 'Birth Date', type: 'text', required: true, placeholder: 'MM/DD/YYYY' },
          { id: 'country', label: 'Country', type: 'text', required: true, placeholder: 'Country' }
        ]
      },
      {
        id: 'hbo',
        name: 'HBO Max',
        description: 'HBO Max streaming',
        group: 'streaming',
        icon: 'Film',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' }
        ]
      }
    ]
  },
  {
    id: 'cloud-services',
    name: 'Cloud Services',
    icon: 'Cloud',
    description: 'Cloud storage and computing platforms',
    forms: [
      {
        id: 'aws',
        name: 'AWS',
        description: 'Amazon Web Services',
        group: 'cloud-services',
        icon: 'Server',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Strong password' },
          { id: 'companyname', label: 'Company Name', type: 'text', required: true, placeholder: 'Company name' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'google-cloud',
        name: 'Google Cloud',
        description: 'Google Cloud Platform',
        group: 'cloud-services',
        icon: 'CloudCog',
        fields: [
          { id: 'email', label: 'Google Email', type: 'email', required: true, placeholder: 'Gmail address' },
          { id: 'projectname', label: 'Project Name', type: 'text', required: true, placeholder: 'Project name' },
          { id: 'organization', label: 'Organization', type: 'text', required: false, placeholder: 'Organization name' },
          { id: 'country', label: 'Country', type: 'text', required: true, placeholder: 'Country' }
        ]
      },
      {
        id: 'dropbox',
        name: 'Dropbox',
        description: 'Cloud storage service',
        group: 'cloud-services',
        icon: 'HardDrive',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      },
      {
        id: 'onedrive',
        name: 'OneDrive',
        description: 'Microsoft cloud storage',
        group: 'cloud-services',
        icon: 'Folder',
        fields: [
          { id: 'email', label: 'Microsoft Email', type: 'email', required: true, placeholder: 'Microsoft account email' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' },
          { id: 'country', label: 'Country', type: 'text', required: true, placeholder: 'Country/Region' }
        ]
      },
      {
        id: 'azure',
        name: 'Microsoft Azure',
        description: 'Azure cloud platform',
        group: 'cloud-services',
        icon: 'Zap',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Work or school email' },
          { id: 'companyname', label: 'Company', type: 'text', required: true, placeholder: 'Company name' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' },
          { id: 'country', label: 'Country', type: 'text', required: true, placeholder: 'Country' }
        ]
      }
    ]
  },
  {
    id: 'productivity',
    name: 'Productivity Tools',
    icon: 'Briefcase',
    description: 'Business and productivity applications',
    forms: [
      {
        id: 'slack',
        name: 'Slack',
        description: 'Team communication platform',
        group: 'productivity',
        icon: 'MessageCircle',
        fields: [
          { id: 'email', label: 'Work Email', type: 'email', required: true, placeholder: 'Work email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Create password' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Your full name' },
          { id: 'workspacename', label: 'Workspace Name', type: 'text', required: true, placeholder: 'Workspace name' }
        ]
      },
      {
        id: 'notion',
        name: 'Notion',
        description: 'All-in-one workspace',
        group: 'productivity',
        icon: 'FileText',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'name', label: 'Display Name', type: 'text', required: true, placeholder: 'Your name' },
          { id: 'workspace', label: 'Workspace', type: 'text', required: false, placeholder: 'Workspace name' }
        ]
      },
      {
        id: 'trello',
        name: 'Trello',
        description: 'Project management boards',
        group: 'productivity',
        icon: 'Kanban',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Full name' },
          { id: 'teamname', label: 'Team Name', type: 'text', required: false, placeholder: 'Team name (optional)' }
        ]
      },
      {
        id: 'asana',
        name: 'Asana',
        description: 'Task and project management',
        group: 'productivity',
        icon: 'CheckSquare',
        fields: [
          { id: 'email', label: 'Work Email', type: 'email', required: true, placeholder: 'Work email' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' }
        ]
      },
      {
        id: 'monday',
        name: 'Monday.com',
        description: 'Work operating system',
        group: 'productivity',
        icon: 'Calendar',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Full name' },
          { id: 'companyname', label: 'Company', type: 'text', required: true, placeholder: 'Company name' }
        ]
      }
    ]
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    icon: 'Store',
    description: 'Online marketplace platforms',
    forms: [
      {
        id: 'airbnb',
        name: 'Airbnb',
        description: 'Home sharing platform',
        group: 'marketplace',
        icon: 'Home',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'uber',
        name: 'Uber',
        description: 'Ride sharing service',
        group: 'marketplace',
        icon: 'Car',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Mobile number' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' }
        ]
      },
      {
        id: 'doordash',
        name: 'DoorDash',
        description: 'Food delivery service',
        group: 'marketplace',
        icon: 'Utensils',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'phone', label: 'Phone', type: 'phone', required: true, placeholder: 'Phone number' }
        ]
      },
      {
        id: 'fiverr',
        name: 'Fiverr',
        description: 'Freelance services marketplace',
        group: 'marketplace',
        icon: 'Briefcase',
        fields: [
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'country', label: 'Country', type: 'text', required: true, placeholder: 'Country' }
        ]
      },
      {
        id: 'upwork',
        name: 'Upwork',
        description: 'Professional freelancing',
        group: 'marketplace',
        icon: 'User',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      }
    ]
  },
  {
    id: 'education',
    name: 'Education & Learning',
    icon: 'GraduationCap',
    description: 'Educational platforms and learning services',
    forms: [
      {
        id: 'coursera',
        name: 'Coursera',
        description: 'Online course platform',
        group: 'education',
        icon: 'BookOpen',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      },
      {
        id: 'udemy',
        name: 'Udemy',
        description: 'Online learning marketplace',
        group: 'education',
        icon: 'Monitor',
        fields: [
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Your full name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'interests', label: 'Learning Interests', type: 'text', required: false, placeholder: 'What do you want to learn?' }
        ]
      },
      {
        id: 'khan-academy',
        name: 'Khan Academy',
        description: 'Free online education',
        group: 'education',
        icon: 'Lightbulb',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'birthdate', label: 'Birth Date', type: 'text', required: true, placeholder: 'MM/DD/YYYY' }
        ]
      },
      {
        id: 'skillshare',
        name: 'Skillshare',
        description: 'Creative skills learning',
        group: 'education',
        icon: 'Palette',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' }
        ]
      },
      {
        id: 'duolingo',
        name: 'Duolingo',
        description: 'Language learning app',
        group: 'education',
        icon: 'Languages',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'nativelang', label: 'Native Language', type: 'text', required: true, placeholder: 'Your native language' }
        ]
      }
    ]
  },
  {
    id: 'development',
    name: 'Developer Tools',
    icon: 'Code',
    description: 'Development platforms and coding tools',
    forms: [
      {
        id: 'github',
        name: 'GitHub',
        description: 'Code repository hosting',
        group: 'development',
        icon: 'Github',
        fields: [
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Strong password' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: false, placeholder: 'Your full name' }
        ]
      },
      {
        id: 'gitlab',
        name: 'GitLab',
        description: 'DevOps platform',
        group: 'development',
        icon: 'GitBranch',
        fields: [
          { id: 'firstname', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
          { id: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Username' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' }
        ]
      },
      {
        id: 'vercel',
        name: 'Vercel',
        description: 'Frontend deployment platform',
        group: 'development',
        icon: 'Rocket',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'username', label: 'Username', type: 'text', required: true, placeholder: 'Choose username' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Full name' }
        ]
      },
      {
        id: 'netlify',
        name: 'Netlify',
        description: 'Web hosting and automation',
        group: 'development',
        icon: 'Globe',
        fields: [
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Full name' },
          { id: 'company', label: 'Company', type: 'text', required: false, placeholder: 'Company name' }
        ]
      },
      {
        id: 'docker',
        name: 'Docker Hub',
        description: 'Container registry',
        group: 'development',
        icon: 'Container',
        fields: [
          { id: 'username', label: 'Docker ID', type: 'text', required: true, placeholder: 'Docker ID' },
          { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email address' },
          { id: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Password' },
          { id: 'fullname', label: 'Full Name', type: 'text', required: true, placeholder: 'Full name' }
        ]
      }
    ]
  }
];