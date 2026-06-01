import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextField from "./ui/TextField";
import Button from "./ui/Button";
import { usePostApiBookings } from "../api/bookings/bookings";
import { useGetApiUserMe } from "../api/users/users";
import { useAuthStore } from "../store/auth";
import toast from "react-hot-toast";

const guestSchema = z.object({
  name: z.string().min(2, { message: "Ім'я — мінімум 2 символи" }),
  email: z.string().email({ message: "Введіть коректний email" }),
  phone: z.string().optional(),
  message: z.string().optional(),
});

const authSchema = z.object({
  phone: z.string().optional(),
  message: z.string().optional(),
});

type GuestFormValues = z.infer<typeof guestSchema>;
type AuthFormValues = z.infer<typeof authSchema>;

interface BookingFormProps {
  artistId: string;
  artistName: string;
  onSuccess?: () => void;
}

const SuccessCard = ({ artistName, onReset }: { artistName: string; onReset: () => void }) => (
  <div className="flex flex-col items-center gap-4 rounded-2xl border border-primary/30 bg-primary-light/20 p-8 text-center dark:border-primary/35 dark:bg-primary/10">
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-2xl dark:bg-primary/25">
      ✓
    </span>
    <h3 className="font-display text-xl font-semibold text-primary dark:text-primary-light">
      Запит надіслано!
    </h3>
    <p className="text-sm text-text-muted dark:text-text-muted-dark">
      {artistName} отримає ваш запит і зв'яжеться з вами найближчим часом.
    </p>
    <Button variant="outline" size="sm" onClick={onReset}>
      Надіслати ще один запит
    </Button>
  </div>
);

const MessageArea = ({ register }: { register: ReturnType<typeof useForm<AuthFormValues>>["register"] }) => (
  <div>
    <label
      htmlFor="booking-message"
      className="mb-1 block text-sm font-medium text-primary dark:text-primary-light"
    >
      Повідомлення{" "}
      <span className="text-text-muted dark:text-text-muted-dark">(необов'язково)</span>
    </label>
    <textarea
      id="booking-message"
      rows={3}
      placeholder="Розкажіть про ваші побажання або питання..."
      className="w-full resize-none rounded-xl border border-border-input bg-bg-input px-4 py-2.5 text-text transition-[border-color,box-shadow] duration-200 placeholder:text-text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/35 dark:border-border-input-dark dark:bg-bg-input-dark dark:text-text-light dark:placeholder:text-text-muted-dark/70 dark:hover:border-primary-light/70"
      {...register("message")}
    />
  </div>
);

const GuestBookingForm = ({
  artistId,
  onSubmitted,
}: {
  artistId: string;
  onSubmitted: () => void;
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GuestFormValues>({ resolver: zodResolver(guestSchema) });

  const { mutate: createBooking, isPending } = usePostApiBookings({
    mutation: {
      onSuccess: () => {
        reset();
        onSubmitted();
        toast.success("Запит успішно надіслано!");
      },
      onError: () => {
        toast.error("Помилка при відправці запиту");
      },
    },
  });

  const onSubmit = (data: GuestFormValues) => {
    createBooking({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        message: data.message,
        artistId,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <TextField
        label="Ім'я"
        placeholder="Ваше ім'я"
        error={errors.name?.message}
        {...register("name")}
      />
      <TextField
        label="Email"
        type="email"
        placeholder="your@email.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <TextField
        label="Телефон"
        type="tel"
        placeholder="+380..."
        hint="Необов'язково, але допоможе майстру швидше зв'язатися"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <MessageArea register={register as unknown as ReturnType<typeof useForm<AuthFormValues>>["register"]} />
      <Button type="submit" isLoading={isPending} disabled={isPending} className="w-full justify-center">
        Записатися на консультацію
      </Button>
    </form>
  );
};

const AuthBookingForm = ({
  artistId,
  userName,
  userEmail,
  onSubmitted,
}: {
  artistId: string;
  userName: string;
  userEmail: string;
  onSubmitted: () => void;
}) => {
  const { register, handleSubmit, reset } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
  });

  const { mutate: createBooking, isPending } = usePostApiBookings({
    mutation: {
      onSuccess: () => {
        reset();
        onSubmitted();
        toast.success("Запит успішно надіслано!");
      },
      onError: () => {
        toast.error("Помилка при відправці запиту");
      },
    },
  });

  const onSubmit = (data: AuthFormValues) => {
    createBooking({
      data: {
        name: userName,
        email: userEmail,
        phone: data.phone || undefined,
        message: data.message,
        artistId,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <p className="text-sm text-text-muted dark:text-text-muted-dark">
        Запит буде надіслано від{" "}
        <span className="font-medium text-primary dark:text-primary-light">{userName}</span>
        {" "}({userEmail})
      </p>
      <TextField
        label="Телефон"
        type="tel"
        placeholder="+380..."
        hint="Необов'язково, але допоможе майстру швидше зв'язатися"
        {...register("phone")}
      />
      <MessageArea register={register} />
      <Button type="submit" isLoading={isPending} disabled={isPending} className="w-full justify-center">
        Записатися на консультацію
      </Button>
    </form>
  );
};

const BookingForm = ({ artistId, artistName, onSuccess }: BookingFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const { guestMode, accessToken } = useAuthStore();

  const { data: userData } = useGetApiUserMe({
    query: { enabled: !guestMode && !!accessToken, refetchOnWindowFocus: false },
  });
  const user = userData?.data;
  const isLoggedIn = !!accessToken && !guestMode && !!user;

  const handleSubmitted = () => {
    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return <SuccessCard artistName={artistName} onReset={() => setSubmitted(false)} />;
  }

  if (isLoggedIn) {
    return (
      <AuthBookingForm
        artistId={artistId}
        userName={user.username || ""}
        userEmail={user.email || ""}
        onSubmitted={handleSubmitted}
      />
    );
  }

  return (
    <GuestBookingForm
      artistId={artistId}
      onSubmitted={handleSubmitted}
    />
  );
};

export default BookingForm;
