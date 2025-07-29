--
-- PostgreSQL database dump
--

-- Dumped from database version 15.13
-- Dumped by pg_dump version 15.13

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO fitness_user;

--
-- Name: achievements; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.achievements (
    achievement_id bigint NOT NULL,
    achievement_name character varying(100) NOT NULL,
    description text NOT NULL,
    category character varying(50) NOT NULL,
    required_value integer NOT NULL,
    points integer NOT NULL,
    badge_image_url character varying(500),
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.achievements OWNER TO fitness_user;

--
-- Name: achievements_achievement_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.achievements_achievement_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.achievements_achievement_id_seq OWNER TO fitness_user;

--
-- Name: achievements_achievement_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.achievements_achievement_id_seq OWNED BY public.achievements.achievement_id;


--
-- Name: body_measurements; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.body_measurements (
    measurement_id bigint NOT NULL,
    user_id bigint NOT NULL,
    measurement_date date NOT NULL,
    weight numeric(5,2),
    body_fat_percentage numeric(5,2),
    muscle_mass numeric(5,2),
    chest numeric(5,2),
    waist numeric(5,2),
    hips numeric(5,2),
    thigh numeric(5,2),
    bicep numeric(5,2),
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.body_measurements OWNER TO fitness_user;

--
-- Name: body_measurements_measurement_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.body_measurements_measurement_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.body_measurements_measurement_id_seq OWNER TO fitness_user;

--
-- Name: body_measurements_measurement_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.body_measurements_measurement_id_seq OWNED BY public.body_measurements.measurement_id;


--
-- Name: challenge_participants; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.challenge_participants (
    participant_id bigint NOT NULL,
    challenge_id bigint NOT NULL,
    user_id bigint NOT NULL,
    progress numeric(10,2) DEFAULT 0 NOT NULL,
    is_completed boolean DEFAULT false NOT NULL,
    completed_at timestamp(3) without time zone,
    rank integer,
    joined_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.challenge_participants OWNER TO fitness_user;

--
-- Name: challenge_participants_participant_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.challenge_participants_participant_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.challenge_participants_participant_id_seq OWNER TO fitness_user;

--
-- Name: challenge_participants_participant_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.challenge_participants_participant_id_seq OWNED BY public.challenge_participants.participant_id;


--
-- Name: challenges; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.challenges (
    challenge_id bigint NOT NULL,
    challenge_name character varying(100) NOT NULL,
    description text NOT NULL,
    challenge_type character varying(50) NOT NULL,
    start_date date NOT NULL,
    end_date date NOT NULL,
    target_value numeric(10,2),
    reward_points integer NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.challenges OWNER TO fitness_user;

--
-- Name: challenges_challenge_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.challenges_challenge_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.challenges_challenge_id_seq OWNER TO fitness_user;

--
-- Name: challenges_challenge_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.challenges_challenge_id_seq OWNED BY public.challenges.challenge_id;


--
-- Name: diet_logs; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.diet_logs (
    diet_log_id bigint NOT NULL,
    user_id bigint NOT NULL,
    log_date date NOT NULL,
    meal_type character varying(20) NOT NULL,
    food_name character varying(200) NOT NULL,
    calories integer,
    protein numeric(6,2),
    carbs numeric(6,2),
    fat numeric(6,2),
    quantity numeric(8,2),
    unit character varying(50),
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.diet_logs OWNER TO fitness_user;

--
-- Name: diet_logs_diet_log_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.diet_logs_diet_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.diet_logs_diet_log_id_seq OWNER TO fitness_user;

--
-- Name: diet_logs_diet_log_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.diet_logs_diet_log_id_seq OWNED BY public.diet_logs.diet_log_id;


--
-- Name: exercise_sets; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.exercise_sets (
    set_id bigint NOT NULL,
    workout_exercise_id bigint NOT NULL,
    set_number integer NOT NULL,
    reps integer,
    weight numeric(6,2),
    duration integer,
    distance numeric(8,2),
    rest_time integer,
    is_warmup boolean DEFAULT false NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.exercise_sets OWNER TO fitness_user;

--
-- Name: exercise_sets_set_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.exercise_sets_set_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.exercise_sets_set_id_seq OWNER TO fitness_user;

--
-- Name: exercise_sets_set_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.exercise_sets_set_id_seq OWNED BY public.exercise_sets.set_id;


--
-- Name: exercises; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.exercises (
    exercise_id bigint NOT NULL,
    exercise_name character varying(100) NOT NULL,
    category character varying(50) NOT NULL,
    muscle_group character varying(100) NOT NULL,
    equipment character varying(100),
    difficulty character varying(20) NOT NULL,
    instructions text,
    video_url character varying(500),
    image_url character varying(500),
    calories_per_minute numeric(5,2),
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.exercises OWNER TO fitness_user;

--
-- Name: exercises_exercise_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.exercises_exercise_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.exercises_exercise_id_seq OWNER TO fitness_user;

--
-- Name: exercises_exercise_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.exercises_exercise_id_seq OWNED BY public.exercises.exercise_id;


--
-- Name: goals; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.goals (
    goal_id bigint NOT NULL,
    user_id bigint NOT NULL,
    goal_type character varying(50) NOT NULL,
    target_value numeric(10,2) NOT NULL,
    current_value numeric(10,2) DEFAULT 0 NOT NULL,
    target_date date NOT NULL,
    is_achieved boolean DEFAULT false NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.goals OWNER TO fitness_user;

--
-- Name: goals_goal_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.goals_goal_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.goals_goal_id_seq OWNER TO fitness_user;

--
-- Name: goals_goal_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.goals_goal_id_seq OWNED BY public.goals.goal_id;


--
-- Name: notifications; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.notifications (
    notification_id bigint NOT NULL,
    user_id bigint NOT NULL,
    type character varying(50) NOT NULL,
    title character varying(255) NOT NULL,
    message text NOT NULL,
    is_read boolean DEFAULT false NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.notifications OWNER TO fitness_user;

--
-- Name: notifications_notification_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.notifications_notification_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.notifications_notification_id_seq OWNER TO fitness_user;

--
-- Name: notifications_notification_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.notifications_notification_id_seq OWNED BY public.notifications.notification_id;


--
-- Name: post_comments; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.post_comments (
    comment_id bigint NOT NULL,
    post_id bigint NOT NULL,
    user_id bigint NOT NULL,
    content text NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.post_comments OWNER TO fitness_user;

--
-- Name: post_comments_comment_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.post_comments_comment_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.post_comments_comment_id_seq OWNER TO fitness_user;

--
-- Name: post_comments_comment_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.post_comments_comment_id_seq OWNED BY public.post_comments.comment_id;


--
-- Name: post_likes; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.post_likes (
    like_id bigint NOT NULL,
    post_id bigint NOT NULL,
    user_id bigint NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.post_likes OWNER TO fitness_user;

--
-- Name: post_likes_like_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.post_likes_like_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.post_likes_like_id_seq OWNER TO fitness_user;

--
-- Name: post_likes_like_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.post_likes_like_id_seq OWNED BY public.post_likes.like_id;


--
-- Name: progress_photos; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.progress_photos (
    photo_id bigint NOT NULL,
    user_id bigint NOT NULL,
    photo_url character varying(500) NOT NULL,
    taken_date date NOT NULL,
    weight numeric(5,2),
    notes text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.progress_photos OWNER TO fitness_user;

--
-- Name: progress_photos_photo_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.progress_photos_photo_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.progress_photos_photo_id_seq OWNER TO fitness_user;

--
-- Name: progress_photos_photo_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.progress_photos_photo_id_seq OWNED BY public.progress_photos.photo_id;


--
-- Name: social_posts; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.social_posts (
    post_id bigint NOT NULL,
    user_id bigint NOT NULL,
    content text NOT NULL,
    image_url character varying(500),
    workout_id bigint,
    likes_count integer DEFAULT 0 NOT NULL,
    comments_count integer DEFAULT 0 NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.social_posts OWNER TO fitness_user;

--
-- Name: social_posts_post_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.social_posts_post_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.social_posts_post_id_seq OWNER TO fitness_user;

--
-- Name: social_posts_post_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.social_posts_post_id_seq OWNED BY public.social_posts.post_id;


--
-- Name: user_achievements; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.user_achievements (
    user_achievement_id bigint NOT NULL,
    user_id bigint NOT NULL,
    achievement_id bigint NOT NULL,
    achieved_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.user_achievements OWNER TO fitness_user;

--
-- Name: user_achievements_user_achievement_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.user_achievements_user_achievement_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.user_achievements_user_achievement_id_seq OWNER TO fitness_user;

--
-- Name: user_achievements_user_achievement_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.user_achievements_user_achievement_id_seq OWNED BY public.user_achievements.user_achievement_id;


--
-- Name: user_follows; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.user_follows (
    follow_id bigint NOT NULL,
    follower_id bigint NOT NULL,
    following_id bigint NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.user_follows OWNER TO fitness_user;

--
-- Name: user_follows_follow_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.user_follows_follow_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.user_follows_follow_id_seq OWNER TO fitness_user;

--
-- Name: user_follows_follow_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.user_follows_follow_id_seq OWNED BY public.user_follows.follow_id;


--
-- Name: user_workout_programs; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.user_workout_programs (
    user_program_id bigint NOT NULL,
    user_id bigint NOT NULL,
    program_id bigint NOT NULL,
    start_date date NOT NULL,
    end_date date,
    completion_rate numeric(5,2),
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.user_workout_programs OWNER TO fitness_user;

--
-- Name: user_workout_programs_user_program_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.user_workout_programs_user_program_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.user_workout_programs_user_program_id_seq OWNER TO fitness_user;

--
-- Name: user_workout_programs_user_program_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.user_workout_programs_user_program_id_seq OWNED BY public.user_workout_programs.user_program_id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.users (
    user_id bigint NOT NULL,
    username character varying(50) NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255) NOT NULL,
    profile_image_url character varying(500),
    bio text,
    height numeric(5,2),
    weight numeric(5,2),
    birth_date date,
    gender character varying(10),
    user_tier character varying(20) DEFAULT '브론즈'::character varying NOT NULL,
    total_points integer DEFAULT 0 NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.users OWNER TO fitness_user;

--
-- Name: users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.users_user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.users_user_id_seq OWNER TO fitness_user;

--
-- Name: users_user_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.users_user_id_seq OWNED BY public.users.user_id;


--
-- Name: workout_exercises; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.workout_exercises (
    workout_exercise_id bigint NOT NULL,
    workout_id bigint NOT NULL,
    exercise_id bigint NOT NULL,
    order_in_workout integer NOT NULL,
    target_sets integer,
    target_reps integer,
    target_weight numeric(6,2),
    target_duration integer,
    actual_sets integer,
    notes text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.workout_exercises OWNER TO fitness_user;

--
-- Name: workout_exercises_workout_exercise_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.workout_exercises_workout_exercise_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.workout_exercises_workout_exercise_id_seq OWNER TO fitness_user;

--
-- Name: workout_exercises_workout_exercise_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.workout_exercises_workout_exercise_id_seq OWNED BY public.workout_exercises.workout_exercise_id;


--
-- Name: workout_program_exercises; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.workout_program_exercises (
    program_exercise_id bigint NOT NULL,
    program_id bigint NOT NULL,
    exercise_id bigint NOT NULL,
    day_of_week integer NOT NULL,
    week_number integer NOT NULL,
    order_in_day integer NOT NULL,
    sets integer NOT NULL,
    reps character varying(50) NOT NULL,
    rest_time integer,
    notes text
);


ALTER TABLE public.workout_program_exercises OWNER TO fitness_user;

--
-- Name: workout_program_exercises_program_exercise_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.workout_program_exercises_program_exercise_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.workout_program_exercises_program_exercise_id_seq OWNER TO fitness_user;

--
-- Name: workout_program_exercises_program_exercise_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.workout_program_exercises_program_exercise_id_seq OWNED BY public.workout_program_exercises.program_exercise_id;


--
-- Name: workout_programs; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.workout_programs (
    program_id bigint NOT NULL,
    program_name character varying(100) NOT NULL,
    description text,
    difficulty character varying(20) NOT NULL,
    duration_weeks integer NOT NULL,
    workouts_per_week integer NOT NULL,
    category character varying(50) NOT NULL,
    created_by character varying(50) NOT NULL,
    image_url character varying(500),
    is_premium boolean DEFAULT false NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.workout_programs OWNER TO fitness_user;

--
-- Name: workout_programs_program_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.workout_programs_program_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.workout_programs_program_id_seq OWNER TO fitness_user;

--
-- Name: workout_programs_program_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.workout_programs_program_id_seq OWNED BY public.workout_programs.program_id;


--
-- Name: workouts; Type: TABLE; Schema: public; Owner: fitness_user
--

CREATE TABLE public.workouts (
    workout_id bigint NOT NULL,
    user_id bigint NOT NULL,
    workout_date timestamp(3) without time zone NOT NULL,
    start_time timestamp(3) without time zone NOT NULL,
    end_time timestamp(3) without time zone,
    total_duration integer,
    total_calories integer,
    workout_rating integer,
    routine_id character varying(100),
    notes text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.workouts OWNER TO fitness_user;

--
-- Name: workouts_workout_id_seq; Type: SEQUENCE; Schema: public; Owner: fitness_user
--

CREATE SEQUENCE public.workouts_workout_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.workouts_workout_id_seq OWNER TO fitness_user;

--
-- Name: workouts_workout_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: fitness_user
--

ALTER SEQUENCE public.workouts_workout_id_seq OWNED BY public.workouts.workout_id;


--
-- Name: achievements achievement_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.achievements ALTER COLUMN achievement_id SET DEFAULT nextval('public.achievements_achievement_id_seq'::regclass);


--
-- Name: body_measurements measurement_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.body_measurements ALTER COLUMN measurement_id SET DEFAULT nextval('public.body_measurements_measurement_id_seq'::regclass);


--
-- Name: challenge_participants participant_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.challenge_participants ALTER COLUMN participant_id SET DEFAULT nextval('public.challenge_participants_participant_id_seq'::regclass);


--
-- Name: challenges challenge_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.challenges ALTER COLUMN challenge_id SET DEFAULT nextval('public.challenges_challenge_id_seq'::regclass);


--
-- Name: diet_logs diet_log_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.diet_logs ALTER COLUMN diet_log_id SET DEFAULT nextval('public.diet_logs_diet_log_id_seq'::regclass);


--
-- Name: exercise_sets set_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.exercise_sets ALTER COLUMN set_id SET DEFAULT nextval('public.exercise_sets_set_id_seq'::regclass);


--
-- Name: exercises exercise_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.exercises ALTER COLUMN exercise_id SET DEFAULT nextval('public.exercises_exercise_id_seq'::regclass);


--
-- Name: goals goal_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.goals ALTER COLUMN goal_id SET DEFAULT nextval('public.goals_goal_id_seq'::regclass);


--
-- Name: notifications notification_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.notifications ALTER COLUMN notification_id SET DEFAULT nextval('public.notifications_notification_id_seq'::regclass);


--
-- Name: post_comments comment_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_comments ALTER COLUMN comment_id SET DEFAULT nextval('public.post_comments_comment_id_seq'::regclass);


--
-- Name: post_likes like_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_likes ALTER COLUMN like_id SET DEFAULT nextval('public.post_likes_like_id_seq'::regclass);


--
-- Name: progress_photos photo_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.progress_photos ALTER COLUMN photo_id SET DEFAULT nextval('public.progress_photos_photo_id_seq'::regclass);


--
-- Name: social_posts post_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.social_posts ALTER COLUMN post_id SET DEFAULT nextval('public.social_posts_post_id_seq'::regclass);


--
-- Name: user_achievements user_achievement_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_achievements ALTER COLUMN user_achievement_id SET DEFAULT nextval('public.user_achievements_user_achievement_id_seq'::regclass);


--
-- Name: user_follows follow_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_follows ALTER COLUMN follow_id SET DEFAULT nextval('public.user_follows_follow_id_seq'::regclass);


--
-- Name: user_workout_programs user_program_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_workout_programs ALTER COLUMN user_program_id SET DEFAULT nextval('public.user_workout_programs_user_program_id_seq'::regclass);


--
-- Name: users user_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.users ALTER COLUMN user_id SET DEFAULT nextval('public.users_user_id_seq'::regclass);


--
-- Name: workout_exercises workout_exercise_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_exercises ALTER COLUMN workout_exercise_id SET DEFAULT nextval('public.workout_exercises_workout_exercise_id_seq'::regclass);


--
-- Name: workout_program_exercises program_exercise_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_program_exercises ALTER COLUMN program_exercise_id SET DEFAULT nextval('public.workout_program_exercises_program_exercise_id_seq'::regclass);


--
-- Name: workout_programs program_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_programs ALTER COLUMN program_id SET DEFAULT nextval('public.workout_programs_program_id_seq'::regclass);


--
-- Name: workouts workout_id; Type: DEFAULT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workouts ALTER COLUMN workout_id SET DEFAULT nextval('public.workouts_workout_id_seq'::regclass);


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
eaace13e-37a7-4221-82c2-0348304fc1b1	bdd3ec168da78e4c4b99c86872f16eade6ee683da169eea7600ce4a8f16af7dc	2025-07-27 02:10:58.787505+00	20250727021058_init	\N	\N	2025-07-27 02:10:58.591146+00	1
\.


--
-- Data for Name: achievements; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.achievements (achievement_id, achievement_name, description, category, required_value, points, badge_image_url, created_at) FROM stdin;
1	첫 운동 완료	첫 번째 운동을 완료했습니다	운동	1	50	\N	2025-07-27 02:19:00.943
2	운동 매니아	10회 운동을 완료했습니다	운동	10	100	\N	2025-07-27 02:19:00.946
3	헬스장 단골	50회 운동을 완료했습니다	운동	50	300	\N	2025-07-27 02:19:00.948
4	운동 전문가	100회 운동을 완료했습니다	운동	100	500	\N	2025-07-27 02:19:00.949
5	운동의 신	365회 운동을 완료했습니다	운동	365	1000	\N	2025-07-27 02:19:00.952
6	첫 세트 완료	첫 번째 세트를 완료했습니다	운동	1	25	\N	2025-07-27 02:19:00.954
7	100세트 달성	총 100세트를 완료했습니다	운동	100	150	\N	2025-07-27 02:19:00.956
8	1000세트 달성	총 1000세트를 완료했습니다	운동	1000	400	\N	2025-07-27 02:19:00.957
9	5000세트 달성	총 5000세트를 완료했습니다	운동	5000	800	\N	2025-07-27 02:19:00.959
10	3일 연속	3일 연속 운동했습니다	일관성	3	75	\N	2025-07-27 02:19:00.961
11	7일 연속	7일 연속 운동했습니다	일관성	7	150	\N	2025-07-27 02:19:00.963
12	14일 연속	14일 연속 운동했습니다	일관성	14	300	\N	2025-07-27 02:19:00.964
13	30일 연속	30일 연속 운동했습니다	일관성	30	600	\N	2025-07-27 02:19:00.966
14	불굴의 의지	100일 연속 운동했습니다	일관성	100	1500	\N	2025-07-27 02:19:00.969
15	첫 팔로워	첫 번째 팔로워를 얻었습니다	소셜	1	50	\N	2025-07-27 02:19:00.971
16	인기인	10명의 팔로워를 얻었습니다	소셜	10	100	\N	2025-07-27 02:19:00.972
17	인플루언서	50명의 팔로워를 얻었습니다	소셜	50	300	\N	2025-07-27 02:19:00.974
18	소셜 스타	100명의 팔로워를 얻었습니다	소셜	100	500	\N	2025-07-27 02:19:00.976
19	칼로리 버너	1000칼로리를 소모했습니다	운동	1000	100	\N	2025-07-27 02:19:00.978
20	다이어터	10000칼로리를 소모했습니다	운동	10000	300	\N	2025-07-27 02:19:00.98
21	칼로리 킬러	50000칼로리를 소모했습니다	운동	50000	600	\N	2025-07-27 02:19:00.981
22	메가 버너	100000칼로리를 소모했습니다	운동	100000	1000	\N	2025-07-27 02:19:00.984
23	1시간 운동	총 1시간 운동했습니다	운동	60	50	\N	2025-07-27 02:19:00.986
24	10시간 운동	총 10시간 운동했습니다	운동	600	150	\N	2025-07-27 02:19:00.988
25	100시간 운동	총 100시간 운동했습니다	운동	6000	500	\N	2025-07-27 02:19:00.99
26	1000시간 운동	총 1000시간 운동했습니다	운동	60000	1500	\N	2025-07-27 02:19:00.991
\.


--
-- Data for Name: body_measurements; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.body_measurements (measurement_id, user_id, measurement_date, weight, body_fat_percentage, muscle_mass, chest, waist, hips, thigh, bicep, created_at) FROM stdin;
\.


--
-- Data for Name: challenge_participants; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.challenge_participants (participant_id, challenge_id, user_id, progress, is_completed, completed_at, rank, joined_at) FROM stdin;
\.


--
-- Data for Name: challenges; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.challenges (challenge_id, challenge_name, description, challenge_type, start_date, end_date, target_value, reward_points, created_at) FROM stdin;
\.


--
-- Data for Name: diet_logs; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.diet_logs (diet_log_id, user_id, log_date, meal_type, food_name, calories, protein, carbs, fat, quantity, unit, created_at) FROM stdin;
\.


--
-- Data for Name: exercise_sets; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.exercise_sets (set_id, workout_exercise_id, set_number, reps, weight, duration, distance, rest_time, is_warmup, created_at) FROM stdin;
\.


--
-- Data for Name: exercises; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.exercises (exercise_id, exercise_name, category, muscle_group, equipment, difficulty, instructions, video_url, image_url, calories_per_minute, created_at) FROM stdin;
1	벤치프레스	근력운동	가슴	바벨	중급	벤치에 누워 바벨을 가슴까지 내렸다가 밀어올립니다.	\N	\N	8.00	2025-07-27 02:19:00.901
2	덤벨 플라이	근력운동	가슴	덤벨	초급	덤벨을 양손에 들고 가슴 근육을 늘렸다가 모읍니다.	\N	\N	6.00	2025-07-27 02:19:00.909
3	랫풀다운	근력운동	등	케이블	초급	바를 가슴쪽으로 당겨 등 근육을 수축시킵니다.	\N	\N	7.00	2025-07-27 02:19:00.912
4	데드리프트	근력운동	등	바벨	고급	바닥의 바벨을 허리를 곧게 펴고 들어올립니다.	\N	\N	10.00	2025-07-27 02:19:00.915
5	스쿼트	근력운동	하체	바벨	중급	바벨을 어깨에 메고 앉았다가 일어섭니다.	\N	\N	9.00	2025-07-27 02:19:00.917
6	레그프레스	근력운동	하체	머신	초급	발판을 밀어 다리를 펴고 천천히 굽힙니다.	\N	\N	8.00	2025-07-27 02:19:00.919
7	숄더프레스	근력운동	어깨	덤벨	중급	덤벨을 어깨 위로 밀어올립니다.	\N	\N	7.00	2025-07-27 02:19:00.921
8	사이드 래터럴 레이즈	근력운동	어깨	덤벨	초급	덤벨을 옆으로 들어올려 어깨 높이까지 올립니다.	\N	\N	5.00	2025-07-27 02:19:00.924
9	바벨 컬	근력운동	팔	바벨	초급	바벨을 들고 팔을 굽혀 이두근을 수축시킵니다.	\N	\N	5.00	2025-07-27 02:19:00.926
10	트라이셉스 익스텐션	근력운동	팔	덤벨	초급	덤벨을 머리 뒤로 들고 팔을 펴서 삼두근을 자극합니다.	\N	\N	4.00	2025-07-27 02:19:00.929
11	플랭크	코어운동	복근	맨몸	초급	팔꿈치로 지탱하며 몸을 일직선으로 유지합니다.	\N	\N	4.00	2025-07-27 02:19:00.93
12	크런치	코어운동	복근	맨몸	초급	누워서 상체를 들어올려 복근을 수축시킵니다.	\N	\N	5.00	2025-07-27 02:19:00.932
13	트레드밀 러닝	유산소	전신	트레드밀	초급	트레드밀에서 일정한 속도로 달립니다.	\N	\N	12.00	2025-07-27 02:19:00.934
14	사이클	유산소	하체	사이클	초급	사이클 머신에서 일정한 속도로 페달을 밟습니다.	\N	\N	10.00	2025-07-27 02:19:00.936
15	로잉머신	유산소	전신	로잉머신	중급	로잉머신에서 노 젓기 동작을 반복합니다.	\N	\N	11.00	2025-07-27 02:19:00.939
\.


--
-- Data for Name: goals; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.goals (goal_id, user_id, goal_type, target_value, current_value, target_date, is_achieved, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.notifications (notification_id, user_id, type, title, message, is_read, created_at) FROM stdin;
\.


--
-- Data for Name: post_comments; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.post_comments (comment_id, post_id, user_id, content, created_at) FROM stdin;
\.


--
-- Data for Name: post_likes; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.post_likes (like_id, post_id, user_id, created_at) FROM stdin;
\.


--
-- Data for Name: progress_photos; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.progress_photos (photo_id, user_id, photo_url, taken_date, weight, notes, created_at) FROM stdin;
\.


--
-- Data for Name: social_posts; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.social_posts (post_id, user_id, content, image_url, workout_id, likes_count, comments_count, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: user_achievements; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.user_achievements (user_achievement_id, user_id, achievement_id, achieved_at) FROM stdin;
\.


--
-- Data for Name: user_follows; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.user_follows (follow_id, follower_id, following_id, created_at) FROM stdin;
\.


--
-- Data for Name: user_workout_programs; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.user_workout_programs (user_program_id, user_id, program_id, start_date, end_date, completion_rate, is_active, created_at) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.users (user_id, username, email, password_hash, profile_image_url, bio, height, weight, birth_date, gender, user_tier, total_points, created_at, updated_at) FROM stdin;
1	testuser	test@example.com	$2b$10$FRG.eAlTn5VDO7WA1q3tB.5neVKxFckTtqlk2N2/zMdv2bsGNwGY2	\N	\N	\N	\N	\N	\N	브론즈	0	2025-07-27 02:28:30.231	2025-07-27 02:28:30.231
\.


--
-- Data for Name: workout_exercises; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.workout_exercises (workout_exercise_id, workout_id, exercise_id, order_in_workout, target_sets, target_reps, target_weight, target_duration, actual_sets, notes, created_at) FROM stdin;
\.


--
-- Data for Name: workout_program_exercises; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.workout_program_exercises (program_exercise_id, program_id, exercise_id, day_of_week, week_number, order_in_day, sets, reps, rest_time, notes) FROM stdin;
\.


--
-- Data for Name: workout_programs; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.workout_programs (program_id, program_name, description, difficulty, duration_weeks, workouts_per_week, category, created_by, image_url, is_premium, created_at) FROM stdin;
\.


--
-- Data for Name: workouts; Type: TABLE DATA; Schema: public; Owner: fitness_user
--

COPY public.workouts (workout_id, user_id, workout_date, start_time, end_time, total_duration, total_calories, workout_rating, routine_id, notes, created_at) FROM stdin;
\.


--
-- Name: achievements_achievement_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.achievements_achievement_id_seq', 26, true);


--
-- Name: body_measurements_measurement_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.body_measurements_measurement_id_seq', 1, false);


--
-- Name: challenge_participants_participant_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.challenge_participants_participant_id_seq', 1, false);


--
-- Name: challenges_challenge_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.challenges_challenge_id_seq', 1, false);


--
-- Name: diet_logs_diet_log_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.diet_logs_diet_log_id_seq', 1, false);


--
-- Name: exercise_sets_set_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.exercise_sets_set_id_seq', 1, false);


--
-- Name: exercises_exercise_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.exercises_exercise_id_seq', 15, true);


--
-- Name: goals_goal_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.goals_goal_id_seq', 1, false);


--
-- Name: notifications_notification_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.notifications_notification_id_seq', 1, false);


--
-- Name: post_comments_comment_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.post_comments_comment_id_seq', 1, false);


--
-- Name: post_likes_like_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.post_likes_like_id_seq', 1, false);


--
-- Name: progress_photos_photo_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.progress_photos_photo_id_seq', 1, false);


--
-- Name: social_posts_post_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.social_posts_post_id_seq', 1, false);


--
-- Name: user_achievements_user_achievement_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.user_achievements_user_achievement_id_seq', 1, false);


--
-- Name: user_follows_follow_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.user_follows_follow_id_seq', 1, false);


--
-- Name: user_workout_programs_user_program_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.user_workout_programs_user_program_id_seq', 1, false);


--
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.users_user_id_seq', 1, true);


--
-- Name: workout_exercises_workout_exercise_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.workout_exercises_workout_exercise_id_seq', 1, false);


--
-- Name: workout_program_exercises_program_exercise_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.workout_program_exercises_program_exercise_id_seq', 1, false);


--
-- Name: workout_programs_program_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.workout_programs_program_id_seq', 1, false);


--
-- Name: workouts_workout_id_seq; Type: SEQUENCE SET; Schema: public; Owner: fitness_user
--

SELECT pg_catalog.setval('public.workouts_workout_id_seq', 1, false);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: achievements achievements_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.achievements
    ADD CONSTRAINT achievements_pkey PRIMARY KEY (achievement_id);


--
-- Name: body_measurements body_measurements_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.body_measurements
    ADD CONSTRAINT body_measurements_pkey PRIMARY KEY (measurement_id);


--
-- Name: challenge_participants challenge_participants_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.challenge_participants
    ADD CONSTRAINT challenge_participants_pkey PRIMARY KEY (participant_id);


--
-- Name: challenges challenges_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.challenges
    ADD CONSTRAINT challenges_pkey PRIMARY KEY (challenge_id);


--
-- Name: diet_logs diet_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.diet_logs
    ADD CONSTRAINT diet_logs_pkey PRIMARY KEY (diet_log_id);


--
-- Name: exercise_sets exercise_sets_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.exercise_sets
    ADD CONSTRAINT exercise_sets_pkey PRIMARY KEY (set_id);


--
-- Name: exercises exercises_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.exercises
    ADD CONSTRAINT exercises_pkey PRIMARY KEY (exercise_id);


--
-- Name: goals goals_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.goals
    ADD CONSTRAINT goals_pkey PRIMARY KEY (goal_id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (notification_id);


--
-- Name: post_comments post_comments_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_pkey PRIMARY KEY (comment_id);


--
-- Name: post_likes post_likes_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_likes
    ADD CONSTRAINT post_likes_pkey PRIMARY KEY (like_id);


--
-- Name: progress_photos progress_photos_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.progress_photos
    ADD CONSTRAINT progress_photos_pkey PRIMARY KEY (photo_id);


--
-- Name: social_posts social_posts_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.social_posts
    ADD CONSTRAINT social_posts_pkey PRIMARY KEY (post_id);


--
-- Name: user_achievements user_achievements_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_achievements
    ADD CONSTRAINT user_achievements_pkey PRIMARY KEY (user_achievement_id);


--
-- Name: user_follows user_follows_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_follows
    ADD CONSTRAINT user_follows_pkey PRIMARY KEY (follow_id);


--
-- Name: user_workout_programs user_workout_programs_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_workout_programs
    ADD CONSTRAINT user_workout_programs_pkey PRIMARY KEY (user_program_id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (user_id);


--
-- Name: workout_exercises workout_exercises_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_exercises
    ADD CONSTRAINT workout_exercises_pkey PRIMARY KEY (workout_exercise_id);


--
-- Name: workout_program_exercises workout_program_exercises_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_program_exercises
    ADD CONSTRAINT workout_program_exercises_pkey PRIMARY KEY (program_exercise_id);


--
-- Name: workout_programs workout_programs_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_programs
    ADD CONSTRAINT workout_programs_pkey PRIMARY KEY (program_id);


--
-- Name: workouts workouts_pkey; Type: CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workouts
    ADD CONSTRAINT workouts_pkey PRIMARY KEY (workout_id);


--
-- Name: challenge_participants_challenge_id_user_id_key; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE UNIQUE INDEX challenge_participants_challenge_id_user_id_key ON public.challenge_participants USING btree (challenge_id, user_id);


--
-- Name: post_likes_post_id_user_id_key; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE UNIQUE INDEX post_likes_post_id_user_id_key ON public.post_likes USING btree (post_id, user_id);


--
-- Name: user_achievements_user_id_achievement_id_key; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE UNIQUE INDEX user_achievements_user_id_achievement_id_key ON public.user_achievements USING btree (user_id, achievement_id);


--
-- Name: user_follows_follower_id_following_id_key; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE UNIQUE INDEX user_follows_follower_id_following_id_key ON public.user_follows USING btree (follower_id, following_id);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: users_username_key; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE UNIQUE INDEX users_username_key ON public.users USING btree (username);


--
-- Name: workouts_user_id_workout_date_idx; Type: INDEX; Schema: public; Owner: fitness_user
--

CREATE INDEX workouts_user_id_workout_date_idx ON public.workouts USING btree (user_id, workout_date);


--
-- Name: body_measurements body_measurements_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.body_measurements
    ADD CONSTRAINT body_measurements_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: challenge_participants challenge_participants_challenge_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.challenge_participants
    ADD CONSTRAINT challenge_participants_challenge_id_fkey FOREIGN KEY (challenge_id) REFERENCES public.challenges(challenge_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: challenge_participants challenge_participants_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.challenge_participants
    ADD CONSTRAINT challenge_participants_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: diet_logs diet_logs_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.diet_logs
    ADD CONSTRAINT diet_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: exercise_sets exercise_sets_workout_exercise_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.exercise_sets
    ADD CONSTRAINT exercise_sets_workout_exercise_id_fkey FOREIGN KEY (workout_exercise_id) REFERENCES public.workout_exercises(workout_exercise_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: goals goals_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.goals
    ADD CONSTRAINT goals_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: notifications notifications_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: post_comments post_comments_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.social_posts(post_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: post_comments post_comments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: post_likes post_likes_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_likes
    ADD CONSTRAINT post_likes_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.social_posts(post_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: post_likes post_likes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.post_likes
    ADD CONSTRAINT post_likes_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: progress_photos progress_photos_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.progress_photos
    ADD CONSTRAINT progress_photos_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: social_posts social_posts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.social_posts
    ADD CONSTRAINT social_posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: user_achievements user_achievements_achievement_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_achievements
    ADD CONSTRAINT user_achievements_achievement_id_fkey FOREIGN KEY (achievement_id) REFERENCES public.achievements(achievement_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: user_achievements user_achievements_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_achievements
    ADD CONSTRAINT user_achievements_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: user_follows user_follows_follower_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_follows
    ADD CONSTRAINT user_follows_follower_id_fkey FOREIGN KEY (follower_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: user_follows user_follows_following_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_follows
    ADD CONSTRAINT user_follows_following_id_fkey FOREIGN KEY (following_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: user_workout_programs user_workout_programs_program_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_workout_programs
    ADD CONSTRAINT user_workout_programs_program_id_fkey FOREIGN KEY (program_id) REFERENCES public.workout_programs(program_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: user_workout_programs user_workout_programs_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.user_workout_programs
    ADD CONSTRAINT user_workout_programs_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: workout_exercises workout_exercises_exercise_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_exercises
    ADD CONSTRAINT workout_exercises_exercise_id_fkey FOREIGN KEY (exercise_id) REFERENCES public.exercises(exercise_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: workout_exercises workout_exercises_workout_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_exercises
    ADD CONSTRAINT workout_exercises_workout_id_fkey FOREIGN KEY (workout_id) REFERENCES public.workouts(workout_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: workout_program_exercises workout_program_exercises_exercise_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_program_exercises
    ADD CONSTRAINT workout_program_exercises_exercise_id_fkey FOREIGN KEY (exercise_id) REFERENCES public.exercises(exercise_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: workout_program_exercises workout_program_exercises_program_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workout_program_exercises
    ADD CONSTRAINT workout_program_exercises_program_id_fkey FOREIGN KEY (program_id) REFERENCES public.workout_programs(program_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: workouts workouts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: fitness_user
--

ALTER TABLE ONLY public.workouts
    ADD CONSTRAINT workouts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

