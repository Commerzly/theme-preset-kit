import React from 'react';
import { useParams } from 'react-router-dom';

// After copying components from default theme, import them here:
// import { Button, Card, Badge, Rating, Input, Select } from '@theme/components';

export const ComponentsPage: React.FC = () => {
  const { section } = useParams();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Component Library</h1>
      
      <div style={{ 
        padding: '1.5rem',
        background: '#fef3c7',
        border: '1px solid #fbbf24',
        borderRadius: '8px',
        marginTop: '1rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ marginTop: 0, color: '#92400e' }}>⚠️ Setup Required</h3>
        <p style={{ marginBottom: '1rem', color: '#78350f' }}>
          Before you can preview components, you must copy them from the default theme:
        </p>
        <code style={{
          display: 'block',
          padding: '1rem',
          background: 'white',
          borderRadius: '4px',
          fontSize: '0.875rem'
        }}>
          cp -r ../main-app/src/themes/default/* ./src/themes/custom/
        </code>
      </div>

      {!section && (
        <>
          <section style={{ marginTop: '2rem' }}>
            <h2>Available Components</h2>
            <p>After copying from default theme, you'll have access to:</p>
            
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem',
              marginTop: '1rem'
            }}>
              {[
                'Button', 'Card', 'Header', 'Footer', 'Navigation',
                'ProductCard', 'CategoryCard', 'SearchBar', 'Cart',
                'Banner', 'Slider', 'Modal', 'Toast', 'Badge',
                'Rating', 'Input', 'Select', 'Checkbox', 'Toggle',
                'Tabs', 'Accordion', 'Breadcrumb', 'Pagination'
              ].map(component => (
                <div key={component} style={{
                  padding: '1rem',
                  background: '#f9fafb',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}>
                  <strong>{component}</strong>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginTop: '3rem' }}>
            <h2>Component Examples</h2>
            
            <div style={{ marginTop: '2rem' }}>
              <h3>Buttons</h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {/* Uncomment after copying components:
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                */}
                <button style={{ padding: '0.5rem 1rem' }}>Sample Button</button>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h3>Badges</h3>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {/* Uncomment after copying components:
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
                */}
                <span style={{ 
                  padding: '0.25rem 0.5rem',
                  background: '#3b82f6',
                  color: 'white',
                  borderRadius: '4px',
                  fontSize: '0.875rem'
                }}>
                  Sample Badge
                </span>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h3>Form Elements</h3>
              {/* Uncomment after copying components:
              <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Input placeholder="Text input" />
                <Select>
                  <option>Option 1</option>
                  <option>Option 2</option>
                </Select>
                <Checkbox label="Checkbox option" />
                <Toggle label="Toggle option" />
              </div>
              */}
              <input 
                type="text" 
                placeholder="Sample input" 
                style={{ 
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px'
                }}
              />
            </div>
          </section>
        </>
      )}

      {section === 'buttons' && (
        <section>
          <h2>Button Components</h2>
          <p>Button variations will appear here after copying components from default theme.</p>
        </section>
      )}

      {section === 'forms' && (
        <section>
          <h2>Form Components</h2>
          <p>Form elements will appear here after copying components from default theme.</p>
        </section>
      )}

      {section === 'cards' && (
        <section>
          <h2>Card Components</h2>
          <p>Card variations will appear here after copying components from default theme.</p>
        </section>
      )}

      {section === 'navigation' && (
        <section>
          <h2>Navigation Components</h2>
          <p>Navigation elements will appear here after copying components from default theme.</p>
        </section>
      )}
    </div>
  );
};