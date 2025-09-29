-- POWERGRID Smart Helpdesk Database Schema for Supabase
-- Run this in Supabase SQL Editor

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your_jwt_secret_here';

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    location VARCHAR(100),
    preferred_language VARCHAR(10) DEFAULT 'hindi',
    role VARCHAR(20) DEFAULT 'employee' CHECK (role IN ('employee', 'technician', 'manager', 'admin')),
    is_active BOOLEAN DEFAULT true,
    profile_image TEXT,
    last_login TIMESTAMP WITH TIME ZONE,
    notification_preferences JSONB DEFAULT '{"email": true, "sms": false, "push": true}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create teams table
CREATE TABLE IF NOT EXISTS teams (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    expertise TEXT[],
    categories TEXT[],
    lead_id UUID REFERENCES user_profiles(id),
    working_hours JSONB DEFAULT '{"start": "09:00", "end": "18:00", "timezone": "Asia/Kolkata"}'::jsonb,
    is_active BOOLEAN DEFAULT true,
    sla_targets JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('member', 'senior', 'lead')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(team_id, user_id)
);

-- Create tickets table
CREATE TABLE IF NOT EXISTS tickets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    ticket_id VARCHAR(20) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN (
        'hardware', 'software', 'network', 'access_control', 'email',
        'vpn', 'password_reset', 'account_unlock', 'application_support',
        'printer', 'phone', 'other'
    )),
    subcategory VARCHAR(100),
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    urgency VARCHAR(20) DEFAULT 'medium' CHECK (urgency IN ('low', 'medium', 'high', 'critical')),
    impact VARCHAR(20) DEFAULT 'medium' CHECK (impact IN ('low', 'medium', 'high', 'critical')),
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed', 'pending', 'cancelled')),
    assigned_to UUID REFERENCES user_profiles(id),
    assigned_team UUID REFERENCES teams(id),
    created_by UUID REFERENCES user_profiles(id) NOT NULL,
    source VARCHAR(20) NOT NULL CHECK (source IN ('web', 'mobile', 'email', 'glpi', 'solman', 'phone', 'chat')),
    source_reference VARCHAR(100),
    language VARCHAR(10) DEFAULT 'hindi' CHECK (language IN ('hindi', 'english')),
    attachments JSONB DEFAULT '[]'::jsonb,
    ai_classification JSONB,
    sla JSONB,
    escalation JSONB DEFAULT '{"level": 0}'::jsonb,
    tags TEXT[],
    custom_fields JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create ticket_comments table
CREATE TABLE IF NOT EXISTS ticket_comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE,
    author_id UUID REFERENCES user_profiles(id) NOT NULL,
    content TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create ticket_resolution table
CREATE TABLE IF NOT EXISTS ticket_resolution (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE UNIQUE,
    content TEXT,
    resolved_by UUID REFERENCES user_profiles(id),
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolution_time_hours NUMERIC,
    satisfaction_rating INTEGER CHECK (satisfaction_rating BETWEEN 1 AND 5),
    feedback TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create knowledge_base table
CREATE TABLE IF NOT EXISTS knowledge_base (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    summary TEXT,
    category VARCHAR(50) NOT NULL,
    subcategory VARCHAR(100),
    tags TEXT[],
    keywords TEXT[],
    language VARCHAR(10) DEFAULT 'both' CHECK (language IN ('hindi', 'english', 'both')),
    translations JSONB DEFAULT '{}'::jsonb,
    difficulty VARCHAR(20) DEFAULT 'beginner' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    author_id UUID REFERENCES user_profiles(id) NOT NULL,
    last_updated_by UUID REFERENCES user_profiles(id),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public', 'internal', 'restricted')),
    usage_stats JSONB DEFAULT '{"views": 0, "helpful": 0, "not_helpful": 0}'::jsonb,
    ai_generated BOOLEAN DEFAULT false,
    ai_metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tickets_created_by ON tickets(created_by);
CREATE INDEX IF NOT EXISTS idx_tickets_assigned_to ON tickets(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_priority ON tickets(priority);
CREATE INDEX IF NOT EXISTS idx_tickets_category ON tickets(category);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at);
CREATE INDEX IF NOT EXISTS idx_ticket_comments_ticket_id ON ticket_comments(ticket_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_employee_id ON user_profiles(employee_id);
CREATE INDEX IF NOT EXISTS idx_knowledge_base_category ON knowledge_base(category);
CREATE INDEX IF NOT EXISTS idx_knowledge_base_status ON knowledge_base(status);

-- Create full-text search index for knowledge base
CREATE INDEX IF NOT EXISTS idx_knowledge_base_search ON knowledge_base USING gin(to_tsvector('english', title || ' ' || content || ' ' || summary));

-- Row Level Security Policies
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE ticket_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ticket_resolution ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_base ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Policies for user_profiles
CREATE POLICY "Users can view own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON user_profiles FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
);

-- Policies for tickets
CREATE POLICY "Users can view own tickets" ON tickets FOR SELECT USING (
    created_by = auth.uid() OR 
    assigned_to = auth.uid() OR
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() AND role IN ('admin', 'manager', 'technician')
    )
);

CREATE POLICY "Users can create tickets" ON tickets FOR INSERT WITH CHECK (created_by = auth.uid());

CREATE POLICY "Technicians can update tickets" ON tickets FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() AND role IN ('admin', 'manager', 'technician')
    )
);

-- Policies for knowledge_base
CREATE POLICY "Public articles are visible to all" ON knowledge_base FOR SELECT USING (
    status = 'published' AND visibility IN ('public', 'internal')
);

CREATE POLICY "Technicians can manage articles" ON knowledge_base FOR ALL USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() AND role IN ('admin', 'manager', 'technician')
    )
);

-- Function to generate ticket ID
CREATE OR REPLACE FUNCTION generate_ticket_id()
RETURNS TRIGGER AS $$
DECLARE
    today_str VARCHAR(8);
    count_today INTEGER;
    new_ticket_id VARCHAR(20);
BEGIN
    -- Format: PG + YYYYMMDD + 4-digit sequence
    today_str := to_char(NOW(), 'YYYYMMDD');
    
    -- Count tickets created today
    SELECT COUNT(*) INTO count_today
    FROM tickets 
    WHERE DATE(created_at) = DATE(NOW());
    
    -- Generate ticket ID
    new_ticket_id := 'PG' || today_str || LPAD((count_today + 1)::TEXT, 4, '0');
    
    NEW.ticket_id := new_ticket_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate ticket ID
CREATE TRIGGER trigger_generate_ticket_id
    BEFORE INSERT ON tickets
    FOR EACH ROW
    EXECUTE FUNCTION generate_ticket_id();

-- Function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER trigger_user_profiles_updated_at BEFORE UPDATE ON user_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trigger_tickets_updated_at BEFORE UPDATE ON tickets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trigger_knowledge_base_updated_at BEFORE UPDATE ON knowledge_base FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trigger_teams_updated_at BEFORE UPDATE ON teams FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO user_profiles (id, employee_id, first_name, last_name, email, department, designation, role, preferred_language) VALUES
    ('00000000-0000-0000-0000-000000000001', 'ADMIN001', 'Admin', 'User', 'admin@powergrid.in', 'IT Department', 'System Administrator', 'admin', 'hindi'),
    ('00000000-0000-0000-0000-000000000002', 'EMP001', 'राजेश', 'कुमार', 'employee@powergrid.in', 'Operations', 'Senior Engineer', 'employee', 'hindi'),
    ('00000000-0000-0000-0000-000000000003', 'TECH001', 'अमित', 'सिंह', 'technician@powergrid.in', 'IT Support', 'IT Support Specialist', 'technician', 'english')
ON CONFLICT (employee_id) DO NOTHING;

-- Insert sample teams
INSERT INTO teams (id, name, description, categories, lead_id) VALUES
    ('10000000-0000-0000-0000-000000000001', 'Hardware Support Team', 'Handles hardware-related issues', ARRAY['hardware', 'printer'], '00000000-0000-0000-0000-000000000003'),
    ('10000000-0000-0000-0000-000000000002', 'Software Support Team', 'Handles software installations', ARRAY['software', 'application_support'], '00000000-0000-0000-0000-000000000001'),
    ('10000000-0000-0000-0000-000000000003', 'Network Support Team', 'Handles network and VPN issues', ARRAY['network', 'vpn'], '00000000-0000-0000-0000-000000000001')
ON CONFLICT (id) DO NOTHING;

-- Insert team members
INSERT INTO team_members (team_id, user_id, role) VALUES
    ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 'lead'),
    ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'lead'),
    ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'lead')
ON CONFLICT (team_id, user_id) DO NOTHING;

-- Insert sample knowledge base articles
INSERT INTO knowledge_base (
    title, content, summary, category, tags, keywords, 
    language, author_id, status, visibility
) VALUES
(
    'How to Reset Your Password',
    '<h3>Password Reset Procedure</h3><p>To reset your POWERGRID account password:</p><ol><li>Contact IT Help Desk at ext. 1234</li><li>Provide Employee ID and mobile number</li><li>Receive temporary password via SMS</li><li>Login and change password immediately</li></ol>',
    'Step-by-step guide to reset POWERGRID account password',
    'password_reset',
    ARRAY['password', 'reset', 'login'],
    ARRAY['password', 'reset', 'forgot', 'login'],
    'both',
    '00000000-0000-0000-0000-000000000001',
    'published',
    'public'
),
(
    'VPN Connection Setup Guide',
    '<h3>Setting up VPN Connection</h3><p>Configure VPN on your device:</p><h4>Windows:</h4><ol><li>Open Settings > Network & Internet > VPN</li><li>Add VPN connection</li><li>Enter server: vpn.powergrid.in</li></ol>',
    'Complete guide to setup VPN connection',
    'vpn',
    ARRAY['vpn', 'connection', 'remote'],
    ARRAY['vpn', 'remote access', 'connection'],
    'both',
    '00000000-0000-0000-0000-000000000003',
    'published',
    'public'
)
ON CONFLICT DO NOTHING;

-- Insert sample tickets
INSERT INTO tickets (
    title, description, category, priority, status, 
    created_by, source, language
) VALUES
(
    'Password Reset Required',
    'I forgot my password and need to reset it. Please help me recover access to my account.',
    'password_reset',
    'medium',
    'open',
    '00000000-0000-0000-0000-000000000002',
    'web',
    'english'
),
(
    'VPN Connection Not Working',
    'VPN से कनेक्ट नहीं हो पा रहा। घर से काम करने के लिए VPN की जरूरत है।',
    'vpn',
    'high',
    'in_progress',
    '00000000-0000-0000-0000-000000000002',
    'mobile',
    'hindi'
)
ON CONFLICT DO NOTHING;

-- Create functions for RPC calls
CREATE OR REPLACE FUNCTION get_user_dashboard_stats(user_id UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total', COUNT(*),
        'open', COUNT(*) FILTER (WHERE status = 'open'),
        'in_progress', COUNT(*) FILTER (WHERE status = 'in_progress'),
        'resolved', COUNT(*) FILTER (WHERE status = 'resolved'),
        'closed', COUNT(*) FILTER (WHERE status = 'closed')
    ) INTO result
    FROM tickets
    WHERE created_by = user_id;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated, service_role;