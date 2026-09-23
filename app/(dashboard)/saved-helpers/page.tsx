"use client";

import { useState } from "react";
import {
  Search,
  Star,
  MapPin,
  Tag,
  Calendar,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  Bookmark,
} from "lucide-react";
import { savedHelpers } from "./savedHelpersData";
import styles from "./savedHelpers.module.css";

export default function SavedHelpersPage() {
  const [query, setQuery] = useState("");

  const filteredHelpers = savedHelpers.filter((helper) =>
    helper.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Saved Helpers</h1>
          <p className={styles.subtitle}>
            View and manage the helpers you&apos;ve saved for future requests.
          </p>
        </div>

        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type='text'
            placeholder='Search your saved helpers...'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.list}>
        {filteredHelpers.map((helper) => (
          <div className={styles.card} key={helper.id}>
            <div className={styles.avatarBlock}>
              <div className={styles.avatar}>
                {helper.avatarInitials}
                <span
                  className={`${styles.statusDot} ${
                    helper.status === "available"
                      ? styles.statusOnline
                      : styles.statusOffline
                  }`}
                />
              </div>
              <div>
                <h3 className={styles.name}>{helper.name}</h3>
                <p className={styles.roleLine}>
                  {helper.role} <span className={styles.dotSep}>•</span>{" "}
                  {helper.employmentType}
                </p>
                <p className={styles.ratingLine}>
                  <Star size={14} className={styles.starIcon} />
                  {helper.rating.toFixed(1)} ({helper.reviewCount} reviews)
                </p>
                <p className={styles.locationLine}>
                  <MapPin size={14} className={styles.metaIcon} />
                  {helper.location} <span className={styles.dotSep}>•</span>{" "}
                  {helper.distanceKm} km away
                </p>
              </div>
            </div>

            <div className={styles.detailsBlock}>
              <span
                className={`${styles.statusBadge} ${
                  helper.status === "available"
                    ? styles.badgeAvailable
                    : styles.badgeBusy
                }`}
              >
                {helper.status === "available" ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <Clock size={14} />
                )}
                {helper.status === "available" ? "Available" : "Busy"}
              </span>
              <p className={styles.detailLine}>
                <Tag size={14} className={styles.metaIcon} />
                {helper.skills.join(", ")}
              </p>
              <p className={styles.detailLine}>
                <Calendar size={14} className={styles.metaIcon} />
                {helper.experience}
              </p>
            </div>

            <div className={styles.actionsBlock}>
              <button className={styles.viewProfileButton} type='button'>
                View Profile
              </button>
              <button
                className={styles.moreButton}
                type='button'
                aria-label='More options'
              >
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
