-- ============================================
-- ALTER BILLING TABLE TO ADD APPOINTMENT_ID
-- ============================================

SET search_path TO hospital, public;

-- Add appointment_id column to billing table
ALTER TABLE billing 
ADD COLUMN IF NOT EXISTS appointment_id INT;

-- Add foreign key constraint
ALTER TABLE billing
ADD CONSTRAINT fk_billing_appointment
FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE SET NULL;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_billing_appointment_id ON billing(appointment_id);

SELECT 'Billing table altered successfully - appointment_id column added!' as status;
